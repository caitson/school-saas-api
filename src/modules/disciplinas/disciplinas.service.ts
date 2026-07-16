import { Injectable, ConflictException, NotFoundException, Logger } from '@nestjs/common';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';
import { PrismaService } from 'prisma/prisma.service';
import { FilterDisciplinaDto } from './dto/filter-disciplina.dto';

@Injectable()
export class DisciplinasService {
  private readonly logger = new Logger(DisciplinasService.name);

  constructor(private prisma: PrismaService) { }

  async create(createDisciplinaDto: CreateDisciplinaDto) {
    this.logger.log('📝 Criando nova disciplina...');

    const existing = await this.prisma.disciplina.findUnique({
      where: { codigo: createDisciplinaDto.codigo },
    });

    if (existing) {
      throw new ConflictException('Já existe uma disciplina com este código');
    }

    const disciplina = await this.prisma.disciplina.create({
      data: {
        nome: createDisciplinaDto.nome,
        codigo: createDisciplinaDto.codigo,
        descricao: createDisciplinaDto.descricao,
        cargaHoraria: createDisciplinaDto.cargaHoraria,
        ativo: createDisciplinaDto.ativo ?? true,
      },
    });

    this.logger.log(`✅ Disciplina criada: ${disciplina.id}`);
    return disciplina;
  }

  async findAll(filterDto: FilterDisciplinaDto) {
    this.logger.log('📋 Listando disciplinas com paginação...');

    const {
      nome, codigo, ativo, cargaHorariaMin, cargaHorariaMax,
      professorId, turmaId, anoLetivo,
      page = 1, limit = 10, sortBy = 'nome', order = 'asc', search
    } = filterDto;

    // Construir filtros
    const where: any = {};

    if (nome) where.nome = { contains: nome, mode: 'insensitive' };
    if (codigo) where.codigo = { contains: codigo, mode: 'insensitive' };
    if (ativo !== undefined) where.ativo = ativo;

    // Filtro de carga horária
    if (cargaHorariaMin !== undefined || cargaHorariaMax !== undefined) {
      where.cargaHoraria = {};
      if (cargaHorariaMin !== undefined) where.cargaHoraria.gte = cargaHorariaMin;
      if (cargaHorariaMax !== undefined) where.cargaHoraria.lte = cargaHorariaMax;
    }

    // Filtro por professor (disciplinas que um professor leciona)
    if (professorId) {
      where.planejamentos = {
        some: {
          professorId,
          ...(anoLetivo ? { anoLetivo } : {}),
        },
      };
    }

    // Filtro por turma (disciplinas de uma turma)
    if (turmaId) {
      where.planejamentos = {
        some: {
          turmaId,
          ...(anoLetivo ? { anoLetivo } : {}),
        },
      };
    }

    // Busca global
    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { codigo: { contains: search, mode: 'insensitive' } },
        { descricao: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    // ✅ Buscar com SELECT (estilo usuário)
    const [data, total] = await Promise.all([
      this.prisma.disciplina.findMany({
        where,
        select: {
          id: true,
          nome: true,
          codigo: true,
          descricao: true,
          cargaHoraria: true,
          ativo: true,
          updatedAt: true,
          planejamentos: {
            select: {
              id: true,
              turmaId: true,
              professorId: true,
              bimestre: true,
              anoLetivo: true,
              status: true,
              turma: {
                select: {
                  id: true,
                  nome: true,
                  codigo: true,
                  ano: true,
                  turno: true,
                },
              },
              professor: {
                select: {
                  id: true,
                  nome: true,
                  apelido: true,
                  email: true,
                },
              },
            },
            orderBy: {
              anoLetivo: 'desc',
            },
            take: 10, // Limitar planejamentos retornados
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.disciplina.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    // ✅ Retornar dados diretamente (sem formatar)
    return {
      data: data,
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

  // async findAllWithoutPagination() {
  //   this.logger.log('📋 Listando todas as disciplinas...');

  //   return this.prisma.disciplina.findMany({
  //     where: { ativo: true },
  //     include: {
  //       planejamentos: {
  //         include: {
  //           turma: {
  //             select: {
  //               id: true,
  //               nome: true,
  //               ano: true,
  //             },
  //           },
  //           professor: {
  //             select: {
  //               id: true,
  //               nome: true,
  //               apelido: true,
  //             },
  //           },
  //         },
  //       },
  //       _count: {
  //         select: {
  //           planejamentos: true,
  //         },
  //       },
  //     },
  //     orderBy: { nome: 'asc' },
  //   });
  // }

  async findAllWithoutPagination() {
    this.logger.log('📋 Listando todas as disciplinas (sem paginação)...');

    return this.prisma.disciplina.findMany({
      where: { ativo: true },
      select: {
        id: true,
        nome: true,
        codigo: true,
        descricao: true,
        cargaHoraria: true,
        ativo: true,
        updatedAt: true,
        planejamentos: {
          select: {
            id: true,
            turmaId: true,
            professorId: true,
            bimestre: true,
            anoLetivo: true,
            status: true,
            turma: {
              select: {
                id: true,
                nome: true,
                codigo: true,
                ano: true,
                turno: true,
              },
            },
            professor: {
              select: {
                id: true,
                nome: true,
                apelido: true,
                email: true,
              },
            },
          },
          orderBy: {
            anoLetivo: 'desc',
          },
        },
        _count: {
          select: {
            planejamentos: true,
          },
        },
      },
      orderBy: { nome: 'asc' },
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando disciplina ${id}...`);

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id },
      include: {
        planejamentos: {
          include: {
            turma: {
              select: {
                id: true,
                nome: true,
                ano: true,
              },
            },
            professor: {
              select: {
                id: true,
                nome: true,
                apelido: true,
              },
            },
          },
        },
        notas: {
          include: {
            aluno: {
              include: {
                usuario: true,
              },
            },
            turma: true,
          },
        },
        faltas: {
          include: {
            aluno: {
              include: {
                usuario: true,
              },
            },
            turma: true,
          },
        },
      },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    return disciplina;
  }

  async update(id: number, updateDisciplinaDto: UpdateDisciplinaDto) {
    this.logger.log(`🔄 Atualizando disciplina ${id}...`);

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    // Se estiver atualizando o código, verificar se já existe
    if (updateDisciplinaDto.codigo && updateDisciplinaDto.codigo !== disciplina.codigo) {
      const existing = await this.prisma.disciplina.findUnique({
        where: { codigo: updateDisciplinaDto.codigo },
      });

      if (existing) {
        throw new ConflictException('Já existe uma disciplina com este código');
      }
    }

    const updated = await this.prisma.disciplina.update({
      where: { id },
      data: updateDisciplinaDto,
    });

    this.logger.log(`✅ Disciplina ${id} atualizada`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo disciplina ${id}...`);

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id },
      include: {
        planejamentos: {
          where: {
            status: { in: ['publicado', 'aprovado'] },
          },
        },
      },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    if (disciplina.planejamentos.length > 0) {
      throw new ConflictException('Disciplina possui planejamentos ativos. Não pode ser removida.');
    }

    await this.prisma.disciplina.delete({
      where: { id },
    });

    this.logger.log(`✅ Disciplina ${id} removida`);
    return { message: 'Disciplina removida com sucesso' };
  }

  async changeStatus(id: number, ativo: boolean) {
    this.logger.log(`🔄 Alterando status da disciplina ${id} para ${ativo}...`);

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    const updated = await this.prisma.disciplina.update({
      where: { id },
      data: { ativo },
    });

    this.logger.log(`✅ Status da disciplina ${id} alterado`);
    return updated;
  }
}