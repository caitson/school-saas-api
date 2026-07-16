// src/modules/alunos/alunos.service.ts
import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';
import * as bcrypt from 'bcrypt';
import { UserRole } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { PaginationUtil } from 'src/common/utils/pagination.util';
import { FilterAlunoDto } from './dto/filter-aluno.dto';

@Injectable()
export class AlunosService {
  private readonly logger = new Logger(AlunosService.name);

  constructor(private prisma: PrismaService) {}

  async create(createAlunoDto: CreateAlunoDto) {
    this.logger.log('📝 Criando novo aluno...');

    const existingUser = await this.prisma.usuario.findUnique({
      where: { email: createAlunoDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    const senhaPadrao = createAlunoDto.dataNascimento.replace(/-/g, '');
    const hashedPassword = await bcrypt.hash(senhaPadrao, 10);

    // Criar usuário
    const usuario = await this.prisma.usuario.create({
      data: {
        nome: createAlunoDto.nome,
        apelido: createAlunoDto.apelido,
        email: createAlunoDto.email || '',
        senha: hashedPassword,
        role: UserRole.aluno,
        ativo: createAlunoDto.ativo ?? true,
      },
    });

    // Criar aluno vinculado ao usuário
    const aluno = await this.prisma.aluno.create({
      data: {
        usuarioId: usuario.id,
        nome: createAlunoDto.nome,
        apelido: createAlunoDto.apelido,
        email: createAlunoDto.email || '',
        dataNascimento: new Date(createAlunoDto.dataNascimento),
        genero: createAlunoDto.genero,
        telefone: createAlunoDto.telefone || '',
        endereco: createAlunoDto.endereco || '',
        nomePai: createAlunoDto.nomePai,
        nomeMae: createAlunoDto.nomeMae,
        telefoneResponsavel: createAlunoDto.telefoneResponsavel,
        responsavel: createAlunoDto.responsavel,
        observacao: createAlunoDto.observacao,
        ativo: createAlunoDto.ativo ?? true,
      },
      include: {
        usuario: true,
      },
    });

    this.logger.log(`✅ Aluno criado: ${aluno.id}`);
    return aluno;
  }

  async findAll() {
    this.logger.log('📋 Listando todos os alunos...');

    return this.prisma.aluno.findMany({
      where: {
        ativo: true,
      },
      include: {
        usuario: {
          select: {
            id: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
        matriculas: {
          where: {
            ativo: true,
            statusMatricula: 'ativa',
          },
          include: {
            turma: {
              select: {
                id: true,
                nome: true,
                ano: true,
                turno: true,
              },
            },
          },
        },
      },
    });
  }

    async findAllWhitePaginations(filterDto: FilterAlunoDto) {
    this.logger.log('📋 Listando alunos com paginação...');

    const { nome, email, genero, statusInscricao, ativo, turmaId } = filterDto;

    const filters: any = {};

    if (nome) filters.nome = { contains: nome, mode: 'insensitive' };
    if (email) filters.email = { contains: email, mode: 'insensitive' };
    if (genero) filters.genero = genero;
    if (statusInscricao) filters.statusInscricao = statusInscricao;
    if (ativo !== undefined) filters.ativo = ativo;
    if (turmaId) {
      filters.matriculas = {
        some: {
          turmaId,
          ativo: true,
          statusMatricula: 'ativa',
        },
      };
    }

    const searchFields = ['nome', 'apelido', 'email'];

    return PaginationUtil.paginate(
      this.prisma.aluno,
      filterDto,
      filters,
      searchFields,
    );
  }

  async findAlunosByTurma(
    turmaId: number,
    options: {
      page: number;
      limit: number;
      search?: string;
      ativo?: boolean;
    },
  ) {
    this.logger.log(`📋 Buscando alunos da turma ${turmaId}...`);

    const { page, limit, search, ativo } = options;
    const skip = Number((page - 1) * limit);

    // Construir filtros
    const where: any = {
      matriculas: {
        some: {
          turmaId,
          ativo: true,
          statusMatricula: 'ativa',
        },
      },
    };

    if (ativo !== undefined) {
      where.ativo = ativo;
    }

    // Busca global (nome, apelido, email)
    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { apelido: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Buscar dados com paginação
    const [alunos, total] = await Promise.all([
      this.prisma.aluno.findMany({
        where,
        include: {
          usuario: {
            select: {
              id: true,
              email: true,
              role: true,
              ativo: true,
              avatar: true,
            },
          },
          matriculas: {
            where: {
              turmaId,
              ativo: true,
              statusMatricula: 'ativa',
            },
            include: {
              turma: {
                select: {
                  id: true,
                  nome: true,
                  ano: true,
                  turno: true,
                },
              },
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          nome: 'asc',
        },
      }),
      this.prisma.aluno.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: alunos,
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

  async findAlunosByTurmaAll(turmaId: number) {
    this.logger.log(`📋 Buscando todos os alunos da turma ${turmaId}...`);

    // Verificar se a turma existe
    const turma = await this.prisma.turma.findUnique({
      where: { id: turmaId },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    return this.prisma.aluno.findMany({
      where: {
        matriculas: {
          some: {
            turmaId,
            ativo: true,
            statusMatricula: 'ativa',
          },
        },
        ativo: true,
      },
      include: {
        usuario: {
          select: {
            id: true,
            email: true,
            role: true,
            ativo: true,
            avatar: true,
          },
        },
        matriculas: {
          where: {
            turmaId,
            ativo: true,
            statusMatricula: 'ativa',
          },
          include: {
            turma: {
              select: {
                id: true,
                nome: true,
                ano: true,
                turno: true,
              },
            },
          },
        },
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando aluno ${id}...`);

    const aluno = await this.prisma.aluno.findUnique({
      where: { id },
      include: {
        usuario: {
          select: {
            id: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
        matriculas: {
          where: {
            ativo: true,
          },
          include: {
            turma: {
              select: {
                id: true,
                nome: true,
                ano: true,
                turno: true,
              },
            },
          },
          orderBy: {
            anoLetivo: 'desc',
          },
        },
        notas: {
          include: {
            disciplina: true,
            turma: true,
          },
        },
        faltas: {
          include: {
            disciplina: true,
            turma: true,
          },
        },
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    // Calcular turma atual (matrícula ativa)
    const turmaAtual = aluno.matriculas.find(m => m.statusMatricula === 'ativa')?.turma || null;

    return {
      ...aluno,
      turmaAtual,
    };
  }

  async update(id: number, updateAlunoDto: UpdateAlunoDto) {
    this.logger.log(`🔄 Atualizando aluno ${id}...`);

    const aluno = await this.prisma.aluno.findUnique({
      where: { id },
      include: { usuario: true },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    const data: any = {};

    if (updateAlunoDto.nome) data.nome = updateAlunoDto.nome;
    if (updateAlunoDto.apelido) data.apelido = updateAlunoDto.apelido;
    if (updateAlunoDto.dataNascimento) {
      data.dataNascimento = new Date(updateAlunoDto.dataNascimento);
    }
    if (updateAlunoDto.genero) data.genero = updateAlunoDto.genero;
    if (updateAlunoDto.telefone) data.telefone = updateAlunoDto.telefone;
    if (updateAlunoDto.endereco) data.endereco = updateAlunoDto.endereco;
    if (updateAlunoDto.nomePai !== undefined) data.nomePai = updateAlunoDto.nomePai;
    if (updateAlunoDto.nomeMae !== undefined) data.nomeMae = updateAlunoDto.nomeMae;
    if (updateAlunoDto.telefoneResponsavel !== undefined) {
      data.telefoneResponsavel = updateAlunoDto.telefoneResponsavel;
    }
    if (updateAlunoDto.responsavel !== undefined) data.responsavel = updateAlunoDto.responsavel;
    if (updateAlunoDto.observacao !== undefined) data.observacao = updateAlunoDto.observacao;
    if (updateAlunoDto.ativo !== undefined) data.ativo = updateAlunoDto.ativo;

    // Atualizar email no usuário se fornecido
    // if (updateAlunoDto.email && updateAlunoDto.email !== aluno.usuario.email) {
    //   await this.prisma.usuario.update({
    //     where: { id: aluno.usuarioId },
    //     data: { email: updateAlunoDto.email },
    //   });
    // }

    const updated = await this.prisma.aluno.update({
      where: { id },
      data,
      include: {
        usuario: true,
        matriculas: {
          where: { ativo: true },
          include: { turma: true },
        },
      },
    });

    this.logger.log(`✅ Aluno ${id} atualizado`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo aluno ${id}...`);

    const aluno = await this.prisma.aluno.findUnique({
      where: { id },
      include: {
        matriculas: {
          where: {
            statusMatricula: 'ativa',
          },
        },
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    if (aluno.matriculas.length > 0) {
      throw new BadRequestException('Aluno possui matrículas ativas. Não pode ser removido.');
    }

    // Remover aluno e usuário
    await this.prisma.aluno.delete({
      where: { id },
    });

    if (aluno.usuarioId) {
      await this.prisma.usuario.delete({
        where: { id: aluno.usuarioId },
      });
    }

    this.logger.log(`✅ Aluno ${id} removido`);
    return { message: 'Aluno removido com sucesso' };
  }

  async changeStatus(id: number, ativo: boolean) {
    this.logger.log(`🔄 Alterando status do aluno ${id} para ${ativo}...`);

    const aluno = await this.prisma.aluno.findUnique({
      where: { id },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    const updated = await this.prisma.aluno.update({
      where: { id },
      data: { ativo },
    });

    // Atualizar status do usuário também
    if (aluno.usuarioId) {
      await this.prisma.usuario.update({
        where: { id: aluno.usuarioId },
        data: { ativo },
      });
    }

    this.logger.log(`✅ Status do aluno ${id} alterado`);
    return updated;
  }
}