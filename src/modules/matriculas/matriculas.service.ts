// src/modules/matriculas/matriculas.service.ts
import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';
import { StatusMatricula } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { FilterMatriculaDto } from './dto/filter-matricula.dto';

@Injectable()
export class MatriculasService {
  private readonly logger = new Logger(MatriculasService.name);

  constructor(private prisma: PrismaService) { }

  async create(createMatriculaDto: CreateMatriculaDto) {
    this.logger.log('📝 Criando nova matrícula...');

    const aluno = await this.prisma.aluno.findUnique({
      where: { id: createMatriculaDto.alunoId },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    // Verificar se a turma existe e tem capacidade
    const curso = await this.prisma.curso.findUnique({
      where: { id: createMatriculaDto.cursoId },
      include: {
        // matriculas: {
        //   where: {
        //     ativo: true,
        //     statusMatricula: 'ativa',
        //   },
        // },
      },
    });

    if (!curso) {
      throw new NotFoundException('Turma não encontrada');
    }

    // const alunosMatriculados = turma.matriculas.length;
    // if (alunosMatriculados >= turma.capacidade) {
    //   throw new BadRequestException('Turma está lotada');
    // }

    const existingMatricula = await this.prisma.matricula.findFirst({
      where: {
        alunoId: createMatriculaDto.alunoId,
        cursoId: createMatriculaDto.cursoId,
        anoLetivo: createMatriculaDto.anoLetivo,
        ativo: true,
      },
    });

    if (existingMatricula) {
      throw new ConflictException('Aluno já está matriculado nesta turma neste ano letivo');
    }

    const numeroMatricula = this.gerarNumeroMatricula();

    const matricula = await this.prisma.matricula.create({
      data: {
        alunoId: createMatriculaDto.alunoId || 0,
        cursoId: createMatriculaDto.cursoId || 0,
        anoLetivo: createMatriculaDto.anoLetivo,
        valorMatricula: createMatriculaDto.valorMatricula,
        valorMensalidade: createMatriculaDto.valorMensalidade,
        desconto: createMatriculaDto.desconto || 0,
        formaPagamento: createMatriculaDto.formaPagamento,
        statusMatricula: createMatriculaDto.statusMatricula ?? StatusMatricula.pendente,
        observacao: createMatriculaDto.observacao,
        numeroMatricula,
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
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
            // turno: true,
          },
        },
      },
    });

    this.logger.log(`✅ Matrícula criada: ${matricula.id}`);

    await this.gerarFaturas(matricula.id, matricula.anoLetivo, Number(matricula.valorMensalidade));

    return matricula;
  }

  async findAll(filterDto: FilterMatriculaDto) {
    this.logger.log('📋 Listando matrículas com paginação...');

    const {
      alunoId, turmaId, anoLetivo, statusMatricula, ativo,
      page = 1, limit = 10, sortBy = 'dataMatricula', order = 'desc', search
    } = filterDto;

    const where: any = {};

    if (alunoId) where.alunoId = alunoId;
    if (turmaId) where.turmaId = turmaId;
    if (anoLetivo) where.anoLetivo = anoLetivo;
    if (statusMatricula) where.statusMatricula = statusMatricula;
    if (ativo !== undefined) where.ativo = ativo;

    if (search) {
      where.OR = [
        { aluno: { nome: { contains: search, mode: 'insensitive' } } },
        { aluno: { apelido: { contains: search, mode: 'insensitive' } } },
        { numeroMatricula: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.matricula.findMany({
        where,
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
          turma: {
            select: {
              id: true,
              nome: true,
              ano: true,
              turno: true,
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.matricula.count({ where }),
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

  async findAllWithoutPagination() {
    this.logger.log('📋 Listando todas as matrículas...');

    return this.prisma.matricula.findMany({
      where: {
        ativo: true,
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
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
            turno: true,
          },
        },
      },
      orderBy: [
        { anoLetivo: 'desc' },
        { dataMatricula: 'desc' },
      ],
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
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
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
            turno: true,
          },
        },
      },
    });

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    return matricula;
  }

  async findMatriculasByAluno(alunoId: number) {
    this.logger.log(`📋 Buscando matrículas do aluno ${alunoId}...`);

    return this.prisma.matricula.findMany({
      where: {
        alunoId,
        ativo: true,
      },
      include: {
        curso: {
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
    });
  }

  async findMatriculasByTurma(turmaId: number) {
    this.logger.log(`📋 Buscando matrículas da turma ${turmaId}...`);

    return this.prisma.matricula.findMany({
      where: {
        turmaId,
        ativo: true,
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
      orderBy: {
        aluno: {
          nome: 'asc',
        },
      },
    });
  }

  async update(id: number, updateMatriculaDto: UpdateMatriculaDto) {
    this.logger.log(`🔄 Atualizando matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
    });

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    // Se está mudando de turma, verificar capacidade
    if (updateMatriculaDto.cursoId && updateMatriculaDto.cursoId !== matricula.cursoId) {
      const turma = await this.prisma.turma.findUnique({
        where: { id: updateMatriculaDto.cursoId },
        // include: {
        //   matriculas: {
        //     where: {
        //       ativo: true,
        //       statusMatricula: 'ativa',
        //     },
        //   },
        // },
      });

      if (!turma) {
        throw new NotFoundException('Turma não encontrada');
      }

      // if (turma.matriculas.length >= turma.capacidade) {
      //   throw new BadRequestException('Turma está lotada');
      // }
    }

    const updated = await this.prisma.matricula.update({
      where: { id },
      data: {
        turmaId: updateMatriculaDto.cursoId,
        statusMatricula: updateMatriculaDto.statusMatricula,
        valorMensalidade: updateMatriculaDto.valorMensalidade,
        desconto: updateMatriculaDto.desconto,
        formaPagamento: updateMatriculaDto.formaPagamento,
        observacao: updateMatriculaDto.observacao,
        dataRenovacao: updateMatriculaDto.statusMatricula === 'ativa' ? new Date() : undefined,
      },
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
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
          },
        },
      },
    });

    this.logger.log(`✅ Matrícula ${id} atualizada`);
    return updated;
  }

  async cancel(id: number) {
    this.logger.log(`🗑️ Cancelando matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
    });

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    if (matricula.statusMatricula === 'cancelada') {
      throw new BadRequestException('Matrícula já está cancelada');
    }

    const updated = await this.prisma.matricula.update({
      where: { id },
      data: {
        statusMatricula: StatusMatricula.cancelada,
        ativo: false,
      },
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
        turma: {
          select: {
            id: true,
            nome: true,
          },
        },
      },
    });

    this.logger.log(`✅ Matrícula ${id} cancelada`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
    });

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    if (matricula.statusMatricula === 'ativa') {
      throw new BadRequestException('Matrícula ativa não pode ser removida. Cancelar primeiro.');
    }

    await this.prisma.matricula.delete({
      where: { id },
    });

    this.logger.log(`✅ Matrícula ${id} removida`);
    return { message: 'Matrícula removida com sucesso' };
  }

  async getValorMensalidade(turmaId: number, anoLetivo: number): Promise<number> {

    const turma = await this.prisma.turma.findUnique({
      where: { id: turmaId },
      include: { curso: true },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    const preco = await this.prisma.precoCurso.findFirst({
      where: {
        nivelEnsinoId: turma.curso,
        anoLetivo,
        ativo: true,
      },
    });

    if (!preco) {
      throw new NotFoundException(
        `Preço não definido para ${turma.curso.nome} no ano ${anoLetivo}`
      );
    }

    return Number(preco.valorMensalidade);
  }

  private gerarNumeroMatricula(): string {
    const ano = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `MAT-${ano}-${random}`;
  }

  private async gerarFaturas(matriculaId: number, anoLetivo: number, valorMensal: number) {
    const faturas: Array<{ matriculaId: number; competencia: Date; vencimento: Date; valorOriginal: number; valorFinal: number }> = [];
    for (let mes = 1; mes <= 12; mes++) {
      const competencia = new Date(anoLetivo, mes - 1, 1);
      const vencimento = new Date(anoLetivo, mes - 1, 10);
      faturas.push({
        matriculaId,
        competencia,
        vencimento,
        valorOriginal: valorMensal,
        valorFinal: valorMensal, // sem desconto inicial
      });
    }
    await this.prisma.fatura.createMany({ data: faturas });
  }
}