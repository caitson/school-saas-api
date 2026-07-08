// src/modules/turmas/turmas.service.ts
import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class TurmasService {
  private readonly logger = new Logger(TurmasService.name);

  constructor(private prisma: PrismaService) {}

  async create(createTurmaDto: CreateTurmaDto) {
    this.logger.log('📝 Criando nova turma...');

    const existingTurma = await this.prisma.turma.findUnique({
      where: { codigo: createTurmaDto.codigo },
    });

    if (existingTurma) {
      throw new ConflictException('Já existe uma turma com este código');
    }
    
    const turma = await this.prisma.turma.create({
      data: {
        nome: createTurmaDto.nome,
        codigo: createTurmaDto.codigo,
        ano: createTurmaDto.ano,
        turno: createTurmaDto.turno,
        capacidade: createTurmaDto.capacidade || 30,
        ativo: createTurmaDto.ativo ?? true,
      },
    });

    this.logger.log(`✅ Turma criada: ${turma.id}`);
    return turma;
  }

  async findAll() {
    this.logger.log('📋 Listando todas as turmas...');

    return this.prisma.turma.findMany({
      where: {
        ativo: true,
      },
      include: {
        matriculas: {
          where: {
            ativo: true,
            statusMatricula: 'ativa',
          },
          include: {
            aluno: {
              include: {
                usuario: {
                  select: {
                    id: true,
                    nome: true,
                    apelido: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
        planejamentos: {
          include: {
            disciplina: true,
            professor: {
              select: {
                id: true,
                nome: true,
                apelido: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: [
        { ano: 'desc' },
        { nome: 'asc' },
      ],
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando turma ${id}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id },
      include: {
        matriculas: {
          where: {
            ativo: true,
            statusMatricula: 'ativa',
          },
          include: {
            aluno: {
              include: {
                usuario: {
                  select: {
                    id: true,
                    nome: true,
                    apelido: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
        planejamentos: {
          include: {
            disciplina: true,
            professor: {
              select: {
                id: true,
                nome: true,
                apelido: true,
                email: true,
              },
            },
          },
        },
        notas: {
          include: {
            aluno: {
              include: {
                usuario: {
                  select: {
                    id: true,
                    nome: true,
                    apelido: true,
                  },
                },
              },
            },
            disciplina: true,
          },
        },
        faltas: {
          include: {
            aluno: {
              include: {
                usuario: {
                  select: {
                    id: true,
                    nome: true,
                    apelido: true,
                  },
                },
              },
            },
            disciplina: true,
          },
        },
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    return turma;
  }

  async update(id: number, updateTurmaDto: UpdateTurmaDto) {
    this.logger.log(`🔄 Atualizando turma ${id}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    const data: any = {};

    if (updateTurmaDto.nome) data.nome = updateTurmaDto.nome;
    if (updateTurmaDto.codigo) data.codigo = updateTurmaDto.codigo;
    if (updateTurmaDto.ano) data.ano = updateTurmaDto.ano;
    if (updateTurmaDto.turno) data.turno = updateTurmaDto.turno;
    if (updateTurmaDto.capacidade) data.capacidade = updateTurmaDto.capacidade;
    if (updateTurmaDto.ativo !== undefined) data.ativo = updateTurmaDto.ativo;

    const updated = await this.prisma.turma.update({
      where: { id },
      data,
      include: {
        matriculas: {
          where: { ativo: true },
          include: {
            aluno: {
              include: {
                usuario: {
                  select: {
                    id: true,
                    nome: true,
                    apelido: true,
                  },
                },
              },
            },
          },
        },
        planejamentos: {
          include: {
            disciplina: true,
            professor: {
              select: {
                id: true,
                nome: true,
                apelido: true,
                email: true,
              },
            },
          },
        },
      },
    });

    this.logger.log(`✅ Turma ${id} atualizada`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo turma ${id}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id },
      include: {
        matriculas: {
          where: {
            statusMatricula: 'ativa',
          },
        },
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    if (turma.matriculas.length > 0) {
      throw new BadRequestException('Turma possui matrículas ativas. Não pode ser removida.');
    }

    await this.prisma.turma.delete({
      where: { id },
    });

    this.logger.log(`✅ Turma ${id} removida`);
    return { message: 'Turma removida com sucesso' };
  }

  async changeStatus(id: number, ativo: boolean) {
    this.logger.log(`🔄 Alterando status da turma ${id} para ${ativo}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    const updated = await this.prisma.turma.update({
      where: { id },
      data: { ativo },
      select: {
        id: true,
        nome: true,
        codigo: true,
        ativo: true,
      },
    });

    this.logger.log(`✅ Status da turma ${id} alterado`);
    return updated;
  }

  async getAlunosByTurma(turmaId: number) {
    this.logger.log(`📋 Buscando alunos da turma ${turmaId}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id: turmaId },
      include: {
        matriculas: {
          where: {
            ativo: true,
            statusMatricula: 'ativa',
          },
          include: {
            aluno: {
              include: {
                usuario: {
                  select: {
                    id: true,
                    nome: true,
                    apelido: true,
                    email: true,
                    avatar: true,
                  },
                },
              },
            },
          },
          orderBy: {
            aluno: {
              nome: 'asc',
            },
          },
        },
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    return turma;
  }
}