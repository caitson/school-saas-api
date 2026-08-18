import { Injectable, ConflictException, NotFoundException, Logger, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { CreatePrecoCursoDto } from './dto/create-preco-curso.dto';
import { UpdatePrecoCursoDto } from './dto/update-preco-curso.dto';
import { UpdateNiveisDto } from './dto/update-niveis.dto';
import { CreateNiveisDto } from './dto/create-niveis.dto';
import { FilterPrecoDto } from './dto/filter-preco.dto';
import { FilterCursoDto } from './dto/filter-curso.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { FilterNivelDto } from './dto/filter-nivel.dto';

@Injectable()
export class CursosService {
  private readonly logger = new Logger(CursosService.name);

  constructor(private prisma: PrismaService) { }

  async createCurso(createCursoDto: CreateCursoDto) {
    this.logger.log('📝 Criando curso...');
    const existing = await this.prisma.curso.findUnique({
      where: { codigo: createCursoDto.codigo },
    });
    if (existing) throw new ConflictException('Já existe um curso com este código');

    if (createCursoDto.nivelEnsinoId) {
      const nivel = await this.prisma.nivelEnsino.findUnique({
        where: { id: createCursoDto.nivelEnsinoId },
      });
      if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    }

    return this.prisma.curso.create({
      data: {
        nome: createCursoDto.nome,
        codigo: createCursoDto.codigo,
        descricao: createCursoDto.descricao,
        nivelEnsinoId: createCursoDto.nivelEnsinoId,
        cargaHorariaTotal: createCursoDto.cargaHorariaTotal,
        duracaoMeses: createCursoDto.duracaoMeses,
        ativo: createCursoDto.ativo ?? true,
      },
    });
  }

  async findAllCursos() {
    this.logger.log('📋 Listando cursos...');
    return this.prisma.curso.findMany({
      where: { ativo: true },
      include: {
        nivelEnsino: true,
        turmas: {
          select: { id: true, nome: true, codigo: true },
        },
        disciplinas: {
          include: { disciplina: true },
        },
        precos: {
          where: { ativo: true },
          orderBy: { anoLetivo: 'desc' },
        },
      },
      orderBy: { nome: 'asc' },
    });
  }

  async findAllWithPagination(filterDto: FilterCursoDto) {
    this.logger.log('📋 Listando cursos com paginação...');

    const {
      nome, codigo, nivelEnsinoId, ativo,
      page = 1, limit = 10, sortBy = 'nome', order = 'asc', search
    } = filterDto;

    // Construir filtros
    const where: any = {};

    if (nome) where.nome = { contains: nome, mode: 'insensitive' };
    if (codigo) where.codigo = { contains: codigo, mode: 'insensitive' };
    if (nivelEnsinoId) where.nivelEnsinoId = nivelEnsinoId;
    if (ativo !== undefined) where.ativo = ativo;

    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { codigo: { contains: search, mode: 'insensitive' } },
        { descricao: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    try {
      const [data, total] = await Promise.all([
        this.prisma.curso.findMany({
          where,
          include: {
            nivelEnsino: {
              select: {
                id: true,
                nome: true,
                codigo: true,
              },
            },
            turmas: {
              where: { ativo: true },
              select: {
                id: true,
                nome: true,
                codigo: true,
                ano: true,
                turno: true,
              },
              take: 3,
            },
            disciplinas: {
              include: {
                disciplina: {
                  select: {
                    id: true,
                    nome: true,
                    codigo: true,
                  },
                },
              },
              take: 5,
            },
            precos: {
              where: { ativo: true },
              orderBy: { anoLetivo: 'desc' },
              take: 1,
            },
            _count: {
              select: {
                turmas: {
                  where: { ativo: true },
                },
                matriculas: {
                  where: { ativo: true },
                },
              },
            },
          },
          skip,
          take: Number(limit),
          orderBy: {
            [sortBy]: order,
          },
        }),
        this.prisma.curso.count({ where }),
      ]);

      const totalPages = Math.ceil(total / limit);

      return {
        data,
        meta: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrevious: page > 1,
        },
      };
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'ECONNREFUSED') {
        this.logger.error('Banco de dados indisponível', error);
        throw new ServiceUnavailableException('O banco de dados está temporariamente indisponível');
      }
      throw error;
    }
  }

  async findOneCurso(id: number) {
    this.logger.log(`🔍 Buscando curso ${id}...`);
    const curso = await this.prisma.curso.findUnique({
      where: { id },
      include: {
        nivelEnsino: true,
        turmas: true,
        disciplinas: {
          include: { disciplina: true },
        },
        precos: {
          orderBy: { anoLetivo: 'desc' },
        },
      },
    });
    if (!curso) throw new NotFoundException('Curso não encontrado');
    return curso;
  }

  async updateCurso(id: number, updateCursoDto: UpdateCursoDto) {
    this.logger.log(`🔄 Atualizando curso ${id}...`);
    const curso = await this.prisma.curso.findUnique({ where: { id } });
    if (!curso) throw new NotFoundException('Curso não encontrado');

    if (updateCursoDto.codigo && updateCursoDto.codigo !== curso.codigo) {
      const existing = await this.prisma.curso.findUnique({
        where: { codigo: updateCursoDto.codigo },
      });
      if (existing) throw new ConflictException('Código já em uso');
    }

    // Se for alterar nivelEnsinoId, verifica se existe
    if (updateCursoDto.nivelEnsinoId) {
      const nivel = await this.prisma.nivelEnsino.findUnique({
        where: { id: updateCursoDto.nivelEnsinoId },
      });
      if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    }

    return this.prisma.curso.update({
      where: { id },
      data: updateCursoDto,
    });
  }

  async removeCurso(id: number) {
    this.logger.log(`🗑️ Removendo curso ${id}...`);
    const curso = await this.prisma.curso.findUnique({
      where: { id },
      include: {
        turmas: { where: { ativo: true } },
        matriculas: { where: { ativo: true } },
      },
    });
    if (!curso) throw new NotFoundException('Curso não encontrado');
    if (curso.turmas.length > 0) {
      throw new ConflictException('Curso possui turmas ativas. Não pode ser removido.');
    }
    if (curso.matriculas.length > 0) {
      throw new ConflictException('Curso possui matrículas ativas. Não pode ser removido.');
    }
    await this.prisma.curso.delete({ where: { id } });
    return { message: 'Curso removido com sucesso' };
  }

  async createPreco(createPrecoDto: CreatePrecoCursoDto) {
    this.logger.log('📝 Criando preço para curso...');
    const curso = await this.prisma.curso.findUnique({
      where: { id: createPrecoDto.cursoId },
    });
    if (!curso) throw new NotFoundException('Curso não encontrado');

    const existing = await this.prisma.precoCurso.findUnique({
      where: {
        cursoId_anoLetivo: {
          cursoId: createPrecoDto.cursoId,
          anoLetivo: createPrecoDto.anoLetivo,
        },
      },
    });
    if (existing) {
      throw new ConflictException('Já existe um preço para este curso e ano');
    }

    return this.prisma.precoCurso.create({
      data: {
        cursoId: createPrecoDto.cursoId,
        anoLetivo: createPrecoDto.anoLetivo,
        valorMatricula: createPrecoDto.valorMatricula,
        valorMensalidade: createPrecoDto.valorMensalidade,
        descricao: createPrecoDto.descricao,
        ativo: createPrecoDto.ativo ?? true,
      },
      include: { curso: true },
    });
  }

  async findAllPrecos(filterDto: FilterPrecoDto) {
    this.logger.log('📋 Listando preços com paginação...');
    const { cursoId, anoLetivo, ativo, page = 1, limit = 10, sortBy = 'anoLetivo', order = 'desc' } = filterDto;

    const where: any = {};
    if (cursoId) where.cursoId = cursoId;
    if (anoLetivo) where.anoLetivo = anoLetivo;
    if (ativo !== undefined) where.ativo = ativo;

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.precoCurso.findMany({
        where,
        include: {
          curso: {
            select: { id: true, nome: true, codigo: true },
          },
        },
        skip,
        take: Number(limit),
        orderBy: { [sortBy]: order },
      }),
      this.prisma.precoCurso.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);
    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  }

  async findOnePreco(id: number) {
    this.logger.log(`🔍 Buscando preço ${id}...`);
    const preco = await this.prisma.precoCurso.findUnique({
      where: { id },
      include: { curso: true },
    });
    if (!preco) throw new NotFoundException('Preço não encontrado');
    return preco;
  }

  async findPrecoByCursoAndAno(cursoId: number, anoLetivo: number) {
    this.logger.log(`🔍 Buscando preço para curso ${cursoId} e ano ${anoLetivo}...`);
    const preco = await this.prisma.precoCurso.findFirst({
      where: {
        cursoId,
        anoLetivo,
        ativo: true,
      },
      include: { curso: true },
    });
    if (!preco) {
      throw new NotFoundException(
        `Preço não encontrado para este curso no ano ${anoLetivo}`
      );
    }
    return preco;
  }

  async updatePreco(id: number, updatePrecoDto: UpdatePrecoCursoDto) {
    this.logger.log(`🔄 Atualizando preço ${id}...`);
    const preco = await this.prisma.precoCurso.findUnique({ where: { id } });
    if (!preco) throw new NotFoundException('Preço não encontrado');
    return this.prisma.precoCurso.update({
      where: { id },
      data: updatePrecoDto,
      include: { curso: true },
    });
  }

  async removePreco(id: number) {
    this.logger.log(`🗑️ Removendo preço ${id}...`);
    const preco = await this.prisma.precoCurso.findUnique({ where: { id } });
    if (!preco) throw new NotFoundException('Preço não encontrado');
    await this.prisma.precoCurso.delete({ where: { id } });
    return { message: 'Preço removido com sucesso' };
  }

  async getValorMensalidade(turmaId: number, anoLetivo: number): Promise<number> {
    // Agora busca o curso através da turma
    const turma = await this.prisma.turma.findUnique({
      where: { id: turmaId },
      include: { curso: true },
    });
    if (!turma) throw new NotFoundException('Turma não encontrada');
    if (!turma.curso) {
      throw new NotFoundException('Curso não definido para esta turma');
    }

    const preco = await this.prisma.precoCurso.findFirst({
      where: {
        cursoId: turma.cursoId,
        anoLetivo,
        ativo: true,
      },
    });
    if (!preco) {
      throw new NotFoundException(
        `Preço não definido para o curso ${turma.curso.nome} no ano ${anoLetivo}`
      );
    }
    return Number(preco.valorMensalidade);
  }

  async createNivel(createNivelDto: CreateNiveisDto) {
    this.logger.log('📝 Criando nível de ensino...');
    const existing = await this.prisma.nivelEnsino.findUnique({
      where: { codigo: createNivelDto.codigo },
    });
    if (existing) throw new ConflictException('Já existe um nível com este código');
    return this.prisma.nivelEnsino.create({
      data: {
        nome: createNivelDto.nome,
        codigo: createNivelDto.codigo,
        descricao: createNivelDto.descricao,
        ativo: createNivelDto.ativo ?? true,
      },
    });
  }

  async findAllNiveis() {
    this.logger.log('📋 Listando níveis de ensino...');
    return this.prisma.nivelEnsino.findMany({
      where: { ativo: true },
      include: {
        cursos: {
          select: { id: true, nome: true, codigo: true },
        },
      },
      orderBy: { nome: 'asc' },
    });
  }

  async findAllNiveisWithPagination(filterDto: FilterNivelDto) {
  this.logger.log('📋 Listando níveis de ensino com paginação...');

  const {
    nome, codigo, ativo,
    page = 1, limit = 10, sortBy = 'nome', order = 'asc', search
  } = filterDto;

  const where: any = {};

  if (nome) where.nome = { contains: nome, mode: 'insensitive' };
  if (codigo) where.codigo = { contains: codigo, mode: 'insensitive' };
  if (ativo !== undefined) where.ativo = ativo;

  if (search) {
    where.OR = [
      { nome: { contains: search, mode: 'insensitive' } },
      { codigo: { contains: search, mode: 'insensitive' } },
      { descricao: { contains: search, mode: 'insensitive' } },
    ];
  }

  const skip = (page - 1) * limit;

  try {
    const [data, total] = await Promise.all([
      this.prisma.nivelEnsino.findMany({
        where,
        include: {
          cursos: {
            where: { ativo: true },
            select: {
              id: true,
              nome: true,
              codigo: true,
            },
            take: 5, // limita para não sobrecarregar
          },
          _count: {
            select: {
              cursos: {
                where: { ativo: true },
              },
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.nivelEnsino.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError && error.code === 'ECONNREFUSED') {
      this.logger.error('Banco de dados indisponível', error);
      throw new ServiceUnavailableException('O banco de dados está temporariamente indisponível');
    }
    throw error;
  }
}

  async findOneNivel(id: number) {
    this.logger.log(`🔍 Buscando nível ${id}...`);
    const nivel = await this.prisma.nivelEnsino.findUnique({
      where: { id },
      include: {
        cursos: true,
      },
    });
    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    return nivel;
  }

  async updateNivel(id: number, updateNivelDto: UpdateNiveisDto) {
    this.logger.log(`🔄 Atualizando nível ${id}...`);
    const nivel = await this.prisma.nivelEnsino.findUnique({ where: { id } });
    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    if (updateNivelDto.codigo && updateNivelDto.codigo !== nivel.codigo) {
      const existing = await this.prisma.nivelEnsino.findUnique({
        where: { codigo: updateNivelDto.codigo },
      });
      if (existing) throw new ConflictException('Código já em uso');
    }
    return this.prisma.nivelEnsino.update({
      where: { id },
      data: updateNivelDto,
    });
  }

  async removeNivel(id: number) {
    this.logger.log(`🗑️ Removendo nível ${id}...`);
    const nivel = await this.prisma.nivelEnsino.findUnique({
      where: { id },
      include: {
        cursos: { where: { ativo: true } },
      },
    });
    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    if (nivel.cursos.length > 0) {
      throw new ConflictException('Nível possui cursos ativos. Não pode ser removido.');
    }
    await this.prisma.nivelEnsino.delete({ where: { id } });
    return { message: 'Nível removido com sucesso' };
  }
}