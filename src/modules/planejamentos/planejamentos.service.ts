import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreatePlanejamentoDto } from './dto/create-planejamento.dto';
import { UpdatePlanejamentoDto } from './dto/update-planejamento.dto';
import { StatusPlanejamento, UserRole } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { FilterPlanejamentoDto } from './dto/filter-planejamento.dto';

@Injectable()
export class PlanejamentosService {
  private readonly logger = new Logger(PlanejamentosService.name);

  constructor(private prisma: PrismaService) {}

  async create(createPlanejamentoDto: CreatePlanejamentoDto) {
    this.logger.log('📝 Criando planejamento...');

    const turma = await this.prisma.turma.findUnique({
      where: { id: createPlanejamentoDto.turmaId },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id: createPlanejamentoDto.disciplinaId },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    const professor = await this.prisma.usuario.findUnique({
      where: {
        id: createPlanejamentoDto.professorId,
        role: UserRole.professor,
      },
    });

    if (!professor) {
      throw new NotFoundException('Professor não encontrado ou não tem role de professor');
    }

    const existing = await this.prisma.planejamento.findFirst({
      where: {
        turmaId: createPlanejamentoDto.turmaId,
        disciplinaId: createPlanejamentoDto.disciplinaId,
        professorId: createPlanejamentoDto.professorId,
        bimestre: createPlanejamentoDto.bimestre,
        anoLetivo: createPlanejamentoDto.anoLetivo,
      },
    });

    if (existing) {
      throw new ConflictException('Já existe um planejamento para esta combinação');
    }

    const planejamento = await this.prisma.planejamento.create({
      data: {
        turmaId: createPlanejamentoDto.turmaId,
        disciplinaId: createPlanejamentoDto.disciplinaId,
        professorId: createPlanejamentoDto.professorId,
        bimestre: createPlanejamentoDto.bimestre,
        anoLetivo: createPlanejamentoDto.anoLetivo,
        cargaHorariaSemanal: createPlanejamentoDto.cargaHorariaSemanal,
        objetivos: createPlanejamentoDto.objetivos,
        conteudos: createPlanejamentoDto.conteudos || [],
        metodologia: createPlanejamentoDto.metodologia,
        recursos: createPlanejamentoDto.recursos || [],
        avaliacao: createPlanejamentoDto.avaliacao,
        status: createPlanejamentoDto.status || StatusPlanejamento.rascunho,
        dataInicio: createPlanejamentoDto.dataInicio ? new Date(createPlanejamentoDto.dataInicio) : null,
        dataFim: createPlanejamentoDto.dataFim ? new Date(createPlanejamentoDto.dataFim) : null,
        observacao: createPlanejamentoDto.observacao,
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
    });

    this.logger.log(`✅ Planejamento criado: ${planejamento.id}`);
    return planejamento;
  }

async findAll(filterDto: FilterPlanejamentoDto) {
    this.logger.log('📋 Listando planejamentos com paginação...');

    const { 
      turmaId, disciplinaId, professorId, bimestre, anoLetivo, status,
      page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', search
    } = filterDto;

    // Construir filtros
    const where: any = {};

    if (turmaId) where.turmaId = turmaId;
    if (disciplinaId) where.disciplinaId = disciplinaId;
    if (professorId) where.professorId = professorId;
    if (bimestre) where.bimestre = bimestre;
    if (anoLetivo) where.anoLetivo = anoLetivo;
    if (status) where.status = status;

    if (search) {
      where.OR = [
        { turma: { nome: { contains: search, mode: 'insensitive' } } },
        { disciplina: { nome: { contains: search, mode: 'insensitive' } } },
        { professor: { nome: { contains: search, mode: 'insensitive' } } },
        { objetivos: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.planejamento.findMany({
        where,
        include: {
          turma: {
            select: {
              id: true,
              nome: true,
              codigo: true,
              ano: true,
              turno: true,
              capacidade: true,
            },
          },
          disciplina: {
            select: {
              id: true,
              nome: true,
              codigo: true,
              descricao: true,
              cargaHoraria: true,
            },
          },
          professor: {
            select: {
              id: true,
              nome: true,
              apelido: true,
              email: true,
              role: true,
            },
          },
          planosAula: {
            select: {
              id: true,
              titulo: true,
              data: true,
            },
            orderBy: {
              data: 'asc',
            },
          },
          _count: {
            select: {
              planosAula: true,
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.planejamento.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    // ✅ Formatar resposta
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
    this.logger.log('📋 Listando todos os planejamentos...');

    return this.prisma.planejamento.findMany({
      include: {
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
            turno: true,
          },
        },
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        planosAula: {
          select: {
            id: true,
            titulo: true,
            data: true,
          },
        },
      },
      orderBy: [
        { anoLetivo: 'desc' },
        { bimestre: 'asc' },
      ],
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando planejamento ${id}...`);

    const planejamento = await this.prisma.planejamento.findUnique({
      where: { id },
      include: {
        turma: {
          include: {
            matriculas: {
              where: {
                ativo: true,
                statusMatricula: 'ativa',
              },
              include: {
                aluno: {
                  include: {
                    usuario: true,
                  },
                },
              },
            },
          },
        },
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        planosAula: {
          orderBy: { data: 'asc' },
        },
      },
    });

    if (!planejamento) {
      throw new NotFoundException('Planejamento não encontrado');
    }

    return planejamento;
  }

  async update(id: number, updatePlanejamentoDto: UpdatePlanejamentoDto) {
    this.logger.log(`🔄 Atualizando planejamento ${id} ...`);

    const planejamento = await this.prisma.planejamento.findUnique({
      where: { id },
    });

    console.log("planejamento ::: ",planejamento)

    if (!planejamento) {
      throw new NotFoundException('Planejamento não encontrado');
    }

    if (planejamento.status === StatusPlanejamento.publicado ||
        planejamento.status === StatusPlanejamento.aprovado) {
      throw new BadRequestException('Planejamento já está publicado/aprovado. Não pode ser editado.');
    }

    const data: any = { ...updatePlanejamentoDto };

    if (updatePlanejamentoDto.dataInicio) {
      data.dataInicio = new Date(updatePlanejamentoDto.dataInicio);
    }

    if (updatePlanejamentoDto.dataFim) {
      data.dataFim = new Date(updatePlanejamentoDto.dataFim);
    }

    const updated = await this.prisma.planejamento.update({
      where: { id },
      data,
      include: {
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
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

    this.logger.log(`✅ Planejamento ${id} atualizado`);
    return updated;
  }

  async changeStatus(id: number, status: StatusPlanejamento) {
    this.logger.log(`🔄 Alterando status do planejamento ${id} para ${status}...`);

    const planejamento = await this.prisma.planejamento.findUnique({
      where: { id },
    });

    if (!planejamento) {
      throw new NotFoundException('Planejamento não encontrado');
    }

    const updated = await this.prisma.planejamento.update({
      where: { id },
      data: { status },
      include: {
        turma: true,
        disciplina: true,
        professor: true,
      },
    });

    this.logger.log(`✅ Status do planejamento ${id} alterado`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo planejamento ${id}...`);

    const planejamento = await this.prisma.planejamento.findUnique({
      where: { id },
      include: {
        planosAula: true,
      },
    });

    if (!planejamento) {
      throw new NotFoundException('Planejamento não encontrado');
    }

    if (planejamento.status === StatusPlanejamento.publicado ||
        planejamento.status === StatusPlanejamento.aprovado) {
      throw new BadRequestException('Planejamento publicado não pode ser removido');
    }

    if (planejamento.planosAula.length > 0) {
      throw new ConflictException('Planejamento possui planos de aula. Remova-os primeiro.');
    }

    await this.prisma.planejamento.delete({
      where: { id },
    });

    this.logger.log(`✅ Planejamento ${id} removido`);
    return { message: 'Planejamento removido com sucesso' };
  }

  async getPlanejamentosByTurma(turmaId: number) {
    this.logger.log(`📋 Buscando planejamentos da turma ${turmaId}...`);

    return this.prisma.planejamento.findMany({
      where: { turmaId },
      include: {
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
      orderBy: [
        { bimestre: 'asc' },
      ],
    });
  }

  async getPlanejamentosByProfessor(professorId: number) {
    this.logger.log(`📋 Buscando planejamentos do professor ${professorId}...`);

    return this.prisma.planejamento.findMany({
      where: { professorId },
      include: {
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
          },
        },
        disciplina: true,
      },
      orderBy: [
        { anoLetivo: 'desc' },
        { bimestre: 'asc' },
      ],
    });
  }
}