import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateFaltaDto } from './dto/create-falta.dto';
import { UpdateFaltaDto } from './dto/update-falta.dto';
import { StatusFalta } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { FilterFaltaDto } from './dto/filter-falta.dto';

@Injectable()
export class FaltasService {
  private readonly logger = new Logger(FaltasService.name);

  constructor(private prisma: PrismaService) {}

  async create(createFaltaDto: CreateFaltaDto) {
    this.logger.log('📝 Registrando falta...');

    const matricula = await this.prisma.matricula.findFirst({
      where: {
        alunoId: createFaltaDto.alunoId,
        cursoId: createFaltaDto.cursoId,
        anoLetivo: new Date().getFullYear(),
        ativo: true,
        statusMatricula: 'ativa',
      },
    });

    if (!matricula) {
      throw new BadRequestException('Aluno não está matriculado nesta turma');
    }

    const existing = await this.prisma.falta.findFirst({
      where: {
        alunoId: createFaltaDto.alunoId,
        cursoId: createFaltaDto.cursoId,
        disciplinaId: createFaltaDto.disciplinaId,
        data: new Date(createFaltaDto.data),
      },
    });

    if (existing) {
      throw new ConflictException('Já existe uma falta registrada para esta data');
    }

    const falta = await this.prisma.falta.create({
      data: {
        alunoId: createFaltaDto.alunoId,
        cursoId: createFaltaDto.cursoId,
        disciplinaId: createFaltaDto.disciplinaId,
        data: new Date(createFaltaDto.data),
        justificada: createFaltaDto.justificada ?? false,
        justificativa: createFaltaDto.justificativa,
        observacao: createFaltaDto.observacao,
        status: createFaltaDto.status ?? StatusFalta.registrada,
        professorId: 1, // TODO: Pegar do usuário logado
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
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
          },
        },
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
    });

    this.logger.log(`✅ Falta registrada: ${falta.id}`);
    return falta;
  }

    async findAll(filterDto: FilterFaltaDto) {
    this.logger.log('📋 Listando faltas com paginação...');

    const {
      alunoId, turmaId, disciplinaId, status, dataInicio, dataFim, justificada,
      page = 1, limit = 10, sortBy = 'data', order = 'desc', search
    } = filterDto;

    const where: any = {};

    if (alunoId) where.alunoId = alunoId;
    if (turmaId) where.turmaId = turmaId;
    if (disciplinaId) where.disciplinaId = disciplinaId;
    if (status) where.status = status;
    if (justificada !== undefined) where.justificada = justificada;

    if (dataInicio || dataFim) {
      where.data = {};
      if (dataInicio) where.data.gte = new Date(dataInicio);
      if (dataFim) where.data.lte = new Date(dataFim);
    }

    if (search) {
      where.OR = [
        { aluno: { nome: { contains: search, mode: 'insensitive' } } },
        { aluno: { apelido: { contains: search, mode: 'insensitive' } } },
        { disciplina: { nome: { contains: search, mode: 'insensitive' } } },
        { observacao: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.falta.findMany({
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
          curso: {
            select: {
              id: true,
              nome: true,
              // ano: true,
              // turno: true,
            },
          },
          disciplina: {
            select: {
              id: true,
              nome: true,
              codigo: true,
              descricao: true,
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
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.falta.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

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

  async findAllWithoutPagination() {
    this.logger.log('📋 Listando todas as faltas...');

    return this.prisma.falta.findMany({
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
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
          },
        },
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
      orderBy: { data: 'desc' },
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando falta ${id}...`);

    const falta = await this.prisma.falta.findUnique({
      where: { id },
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
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
          },
        },
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
    });

    if (!falta) {
      throw new NotFoundException('Falta não encontrada');
    }

    return falta;
  }

  async update(id: number, updateFaltaDto: UpdateFaltaDto) {
    this.logger.log(`🔄 Atualizando falta ${id}...`);

    const falta = await this.prisma.falta.findUnique({
      where: { id },
    });

    if (!falta) {
      throw new NotFoundException('Falta não encontrada');
    }

    if (updateFaltaDto.justificada && !falta.justificada) {
      updateFaltaDto.status = StatusFalta.justificada;
      updateFaltaDto.dataJustificativa = new Date();
    }

    const updated = await this.prisma.falta.update({
      where: { id },
      data: updateFaltaDto,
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
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
          },
        },
        disciplina: true,
        professor: true,
      },
    });

    this.logger.log(`✅ Falta ${id} atualizada`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo falta ${id}...`);

    const falta = await this.prisma.falta.findUnique({
      where: { id },
    });

    if (!falta) {
      throw new NotFoundException('Falta não encontrada');
    }

    await this.prisma.falta.delete({
      where: { id },
    });

    this.logger.log(`✅ Falta ${id} removida`);
    return { message: 'Falta removida com sucesso' };
  }

  async justificar(id: number, justificativa: string) {
    this.logger.log(`📝 Justificando falta ${id}...`);

    const falta = await this.prisma.falta.findUnique({
      where: { id },
    });

    if (!falta) {
      throw new NotFoundException('Falta não encontrada');
    }

    if (falta.justificada) {
      throw new BadRequestException('Falta já está justificada');
    }

    const updated = await this.prisma.falta.update({
      where: { id },
      data: {
        justificada: true,
        justificativa,
        status: StatusFalta.justificada,
        dataJustificativa: new Date(),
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
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
          },
        },
        disciplina: true,
        professor: true,
      },
    });

    this.logger.log(`✅ Falta ${id} justificada`);
    return updated;
  }

  async getFaltasByAluno(alunoId: number) {
    this.logger.log(`📋 Buscando faltas do aluno ${alunoId}...`);

    return this.prisma.falta.findMany({
      where: { alunoId },
      include: {
        curso: {
          select: {
            id: true,
            nome: true,
            // ano: true,
          },
        },
        disciplina: true,
      },
      orderBy: { data: 'desc' },
    });
  }

  async getFaltasByTurma(cursoId: number) {
    this.logger.log(`📋 Buscando faltas da turma ${cursoId}...`);

    return this.prisma.falta.findMany({
      where: { cursoId },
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
      orderBy: { data: 'desc' },
    });
  }

  async getResumoFaltas(alunoId: number, turmaId: number, anoLetivo: number) {
    this.logger.log(`📋 Gerando resumo de faltas do aluno ${alunoId}...`);

    const faltas = await this.prisma.falta.findMany({
      where: {
        alunoId,
        turmaId,
        data: {
          gte: new Date(anoLetivo, 0, 1),
          lte: new Date(anoLetivo, 11, 31),
        },
      },
      include: {
        disciplina: true,
      },
    });

    const totalFaltas = faltas.length;
    const faltasJustificadas = faltas.filter(f => f.justificada).length;
    const faltasNaoJustificadas = totalFaltas - faltasJustificadas;

    // Calcular percentual de presença
    const diasLetivos = 200; // TODO: Calcular dias letivos reais
    const presencas = diasLetivos - totalFaltas;
    const percentualPresenca = (presencas / diasLetivos) * 100;

    // Faltas por disciplina
    const disciplinas = await this.prisma.disciplina.findMany({
      where: {
        planejamentos: {
          some: {
            turmaId,
            anoLetivo,
          },
        },
      },
    });

    const faltasPorDisciplina = disciplinas.map(disciplina => {
      const faltasDisciplina = faltas.filter(f => f.disciplinaId === disciplina.id);
      return {
        disciplinaId: disciplina.id,
        disciplinaNome: disciplina.nome,
        faltas: faltasDisciplina.length,
        justificadas: faltasDisciplina.filter(f => f.justificada).length,
      };
    });

    return {
      alunoId,
      alunoNome: '', // TODO: Buscar nome do aluno
      turmaId,
      totalFaltas,
      faltasJustificadas,
      faltasNaoJustificadas,
      percentualPresenca,
      disciplinas: faltasPorDisciplina,
    };
  }
}