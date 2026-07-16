import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateNotaDto } from './dto/create-nota.dto';
import { UpdateNotaDto } from './dto/update-nota.dto';
import { PrismaService } from 'prisma/prisma.service';
// import { PaginationUtil } from 'src/common/utils/pagination.util';
import { FilterNotaDto } from './dto/filter-nota.dto';

@Injectable()
export class NotasService {
  private readonly logger = new Logger(NotasService.name);

  constructor(private prisma: PrismaService) { }

  async create(createNotaDto: CreateNotaDto) {
    this.logger.log('📝 Lançando nota...');

    const matricula = await this.prisma.matricula.findFirst({
      where: {
        alunoId: createNotaDto.alunoId,
        turmaId: createNotaDto.turmaId,
        anoLetivo: new Date().getFullYear(),
        ativo: true,
        statusMatricula: 'ativa',
      },
    });

    if (!matricula) {
      throw new BadRequestException('Aluno não está matriculado nesta turma');
    }

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id: createNotaDto.disciplinaId },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    const existing = await this.prisma.nota.findFirst({
      where: {
        alunoId: createNotaDto.alunoId,
        turmaId: createNotaDto.turmaId,
        disciplinaId: createNotaDto.disciplinaId,
        bimestre: createNotaDto.bimestre,
      },
    });

    if (existing) {
      throw new ConflictException('Já existe uma nota para esta combinação');
    }

    const nota = await this.prisma.nota.create({
      data: {
        alunoId: createNotaDto.alunoId,
        turmaId: createNotaDto.turmaId,
        disciplinaId: createNotaDto.disciplinaId,
        bimestre: createNotaDto.bimestre,
        valor: createNotaDto.valor,
        peso: createNotaDto.peso,
        observacao: createNotaDto.observacao,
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

    this.logger.log(`✅ Nota lançada: ${nota.id}`);
    return nota;
  }

  async findAll(filterDto: FilterNotaDto) {
    this.logger.log('📋 Listando notas com paginação...');

    const { alunoId, turmaId, disciplinaId, bimestre, valorMin, valorMax, page, limit, sortBy, order } = filterDto;

    const filters: any = {};
    if (alunoId) filters.alunoId = alunoId;
    if (turmaId) filters.turmaId = turmaId;
    if (disciplinaId) filters.disciplinaId = disciplinaId;
    if (bimestre) filters.bimestre = bimestre;

    if (valorMin !== undefined || valorMax !== undefined) {
      filters.valor = {};
      if (valorMin !== undefined) filters.valor.gte = valorMin;
      if (valorMax !== undefined) filters.valor.lte = valorMax;
    }

    const pageNumber = page || 1;
    const limitNumber = limit || 10;
    const skip = (pageNumber - 1) * limitNumber;
    const sortField = sortBy || 'dataLancamento';
    const sortOrder = order || 'desc';

    const [data, total] = await Promise.all([
      this.prisma.nota.findMany({
        where: filters,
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
        take: Number(limitNumber),
        orderBy: {
          [sortField]: sortOrder,
        },
      }),
      this.prisma.nota.count({ where: filters }),
    ]);

    const totalPages = Math.ceil(total / limitNumber);

    return {
      data: data,
      meta: {
        page: pageNumber,
        limit: limitNumber,
        total,
        totalPages,
        hasNext: pageNumber < totalPages,
        hasPrevious: pageNumber > 1,
      },
    };
  }

  async findAllWithoutPagination() {
    this.logger.log('📋 Listando todas as notas...');

    return this.prisma.nota.findMany({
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
        disciplina: true,
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
      orderBy: { dataLancamento: 'desc' },
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando nota ${id}...`);

    const nota = await this.prisma.nota.findUnique({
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

    if (!nota) {
      throw new NotFoundException('Nota não encontrada');
    }

    return nota;
  }

  async update(id: number, updateNotaDto: UpdateNotaDto) {
    this.logger.log(`🔄 Atualizando nota ${id}...`);

    const nota = await this.prisma.nota.findUnique({
      where: { id },
    });

    if (!nota) {
      throw new NotFoundException('Nota não encontrada');
    }

    const updated = await this.prisma.nota.update({
      where: { id },
      data: updateNotaDto,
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
        disciplina: true,
        professor: true,
      },
    });

    this.logger.log(`✅ Nota ${id} atualizada`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo nota ${id}...`);

    const nota = await this.prisma.nota.findUnique({
      where: { id },
    });

    if (!nota) {
      throw new NotFoundException('Nota não encontrada');
    }

    await this.prisma.nota.delete({
      where: { id },
    });

    this.logger.log(`✅ Nota ${id} removida`);
    return { message: 'Nota removida com sucesso' };
  }

  async getNotasByAluno(alunoId: number) {
    this.logger.log(`📋 Buscando notas do aluno ${alunoId}...`);

    return this.prisma.nota.findMany({
      where: { alunoId },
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
        { bimestre: 'asc' },
      ],
    });
  }

  async getNotasByTurma(turmaId: number) {
    this.logger.log(`📋 Buscando notas da turma ${turmaId}...`);

    return this.prisma.nota.findMany({
      where: { turmaId },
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
      orderBy: [
        { bimestre: 'asc' },
        { aluno: { nome: 'asc' } },
      ],
    });
  }

   async getNotasByDisciplina(disciplinaId: number, bimestre?: number) {
    this.logger.log(`📋 Buscando notas da disciplina ${disciplinaId}...`);

    const where: any = { disciplinaId };
    if (bimestre) where.bimestre = bimestre;

    // const notas = await this.prisma.nota.findMany({
    //   where,
    //   include: this.includeNota,
    //   orderBy: [
    //     { bimestre: 'asc' },
    //     { aluno: { nome: 'asc' } },
    //   ],
    // });

    // return notas.map(nota => this.formatNotaResponse(nota));
  }

  async getBoletim(alunoId: number, turmaId: number, anoLetivo: number) {
    this.logger.log(`📋 Gerando boletim do aluno ${alunoId}...`);

    const notas = await this.prisma.nota.findMany({
      where: {
        alunoId,
        turmaId,
        dataLancamento: {
          gte: new Date(anoLetivo, 0, 1),
          lte: new Date(anoLetivo, 11, 31),
        },
      },
      include: {
        disciplina: true,
      },
    });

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

    const boletim = disciplinas.map(disciplina => {
      const notasDisciplina = notas.filter(n => n.disciplinaId === disciplina.id);

      const notasPorBimestre = [1, 2, 3, 4].map(bimestre => {
        const nota = notasDisciplina.find(n => n.bimestre === bimestre);
        return nota ? nota.valor : null;
      });

      const notasValidas = notasDisciplina.filter(n => n.valor !== null);
      const media = notasValidas.length > 0
        ? notasValidas.reduce((sum, n) => sum + Number(n.valor), 0) / notasValidas.length
        : null;

      const situacao = media !== null
        ? (media >= 6 ? 'Aprovado' : media >= 4 ? 'Recuperação' : 'Reprovado')
        : 'Sem notas';

      return {
        disciplina: disciplina.nome,
        notas: notasPorBimestre,
        media,
        situacao,
      };
    });

    const mediaGeral = boletim
      .filter(b => b.media !== null)
      .reduce((sum, b) => sum + b.media!, 0) / boletim.filter(b => b.media !== null).length || 0;

    return {
      alunoId,
      turmaId,
      anoLetivo,
      disciplinas: boletim,
      mediaGeral,
      situacaoGeral: mediaGeral >= 6 ? 'Aprovado' : mediaGeral >= 4 ? 'Recuperação' : 'Reprovado',
    };
  }

  async getBoletinsTurma(turmaId: number, anoLetivo: number, bimestre?: number) {
    this.logger.log(`📋 Gerando boletins da turma ${turmaId}...`);

    const alunos = await this.prisma.aluno.findMany({
      where: {
        matriculas: {
          some: {
            turmaId,
            ativo: true,
            statusMatricula: 'ativa',
          },
        },
      },
      include: {
        usuario: true,
      },
    });

    const boletins = await Promise.all(
      alunos.map(aluno => this.getBoletim(aluno.id, turmaId, anoLetivo))
    );

    return {
      turmaId,
      anoLetivo,
      bimestre: bimestre || 'Geral',
      totalAlunos: boletins.length,
      alunos: boletins,
    };
  }

  async getResumoTurma(turmaId: number, anoLetivo: number, bimestre?: number) {
    this.logger.log(`📋 Gerando resumo de notas da turma ${turmaId}...`);

    const boletins = await this.getBoletinsTurma(turmaId, anoLetivo, bimestre);

    // Estatísticas
    const medias = boletins.alunos.map(b => b.mediaGeral).filter(m => m > 0);
    const mediaTurma = medias.length > 0
      ? parseFloat((medias.reduce((sum, m) => sum + m, 0) / medias.length).toFixed(2))
      : 0;

    const situacoes = boletins.alunos.map(b => b.situacaoGeral);
    const aprovados = situacoes.filter(s => s === 'Aprovado').length;
    const recuperacao = situacoes.filter(s => s === 'Recuperação').length;
    const reprovados = situacoes.filter(s => s === 'Reprovado').length;
    const semNotas = situacoes.filter(s => s === 'Sem notas').length;

    const alunosComMedia = boletins.alunos
      .map(b => ({
        // aluno: b.aluno,
        media: b.mediaGeral,
      }))
      .filter(a => a.media > 0)
      .sort((a, b) => b.media - a.media);

    const melhorAluno = alunosComMedia.length > 0 ? alunosComMedia[0] : null;
    const piorAluno = alunosComMedia.length > 0 ? alunosComMedia[alunosComMedia.length - 1] : null;

    return {
      turmaId,
      anoLetivo,
      bimestre: bimestre || 'Geral',
      totalAlunos: boletins.totalAlunos,
      estatisticas: {
        mediaTurma,
        aprovados,
        recuperacao,
        reprovados,
        semNotas,
        taxaAprovacao: boletins.totalAlunos > 0
          ? parseFloat(((aprovados / boletins.totalAlunos) * 100).toFixed(2))
          : 0,
      },
      destaques: {
        melhorAluno,
        piorAluno,
      },
    };
  }

  async lancarMultiplasNotas(notas: CreateNotaDto[]) {
    this.logger.log(`📝 Lançando ${notas.length} notas...`);

    const resultados = [];
    const erros = [];

    // for (const notaDto of notas) {
    //   try {
    //     const nota = await this.create(notaDto);
    //     resultados.push(nota);
    //   } catch (error) {
    //     erros.push({
    //       nota: notaDto,
    //       erro: error.message,
    //     });
    //   }
    // }

    return {
      sucesso: resultados.length,
      erros: erros.length,
      resultados,
      errosDetalhes: erros,
    };
  }

}