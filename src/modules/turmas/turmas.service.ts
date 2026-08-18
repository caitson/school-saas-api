// src/modules/turmas/turmas.service.ts
import { Injectable, ConflictException, NotFoundException, Logger } from '@nestjs/common';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { PrismaService } from 'prisma/prisma.service';
import { FilterTurmaDto } from './dto/filter-turma.dto';

@Injectable()
export class TurmasService {
  private readonly logger = new Logger(TurmasService.name);

  constructor(private prisma: PrismaService) { }

  async create(createTurmaDto: CreateTurmaDto) {
    this.logger.log('📝 Criando nova turma... ');

    const existingTurma = await this.prisma.turma.findUnique({
      where: { codigo: createTurmaDto.codigo },
    });

    if (existingTurma) {
      throw new ConflictException('Já existe uma turma com este código');
    }

    const existing = await this.prisma.turma.findFirst({
      where: {
        cursoId: createTurmaDto.cursoId,
        ano: createTurmaDto.ano,
        serie: createTurmaDto.serie,
      },
    });
    
    if (existing){
       throw new ConflictException('Já existe uma turma com esta série e ano para este curso');
    }

    const turma = await this.prisma.turma.create({
      data: {
        nome: createTurmaDto.nome,
        codigo: createTurmaDto.codigo,
        ano: createTurmaDto.ano,
        turno: createTurmaDto.turno,
        cursoId: createTurmaDto.cursoId,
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

  async findAllWhitePaginations(filterDto: FilterTurmaDto) {
    this.logger.log('📋 Listando turmas com paginação...');

    const { nome, codigo, ano, turno, ativo, professorId, page = 1, limit = 10, sortBy = 'nome', order = 'asc', search } = filterDto;

    const filters: any = {};

    if (nome) filters.nome = { contains: nome, mode: 'insensitive' };
    if (codigo) filters.codigo = { contains: codigo, mode: 'insensitive' };
    if (ano) filters.ano = Number(ano);
    if (turno) filters.turno = turno;
    if (ativo !== undefined) filters.ativo = ativo;
    if (professorId) {
      filters.planejamentos = {
        some: {
          professorId,
          ativo: true,
        },
      };
    }

    if (search) {
      filters.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { codigo: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.turma.findMany({
        where: filters,
        include: {
          curso: {
            select: {
              id: true,
              nome: true,
              codigo: true,
            },
          },
          // matriculas: {
          //   where: {
          //     ativo: true,
          //     statusMatricula: 'ativa',
          //   },
          //   select: {
          //     id: true,
          //     alunoId: true,
          //   },
          // },
          planejamentos: {
            select: {
              id: true,
              professor: {
                select: {
                  id: true,
                  nome: true,
                  apelido: true,
                  email: true,
                },
              },
              disciplina: {
                select: {
                  id: true,
                  nome: true,
                  codigo: true,
                },
              },
            },
          },
          // _count: {
          //   select: {
          //     curso: {
          //       where: {
          //         ativo: true,
          //         statusMatricula: 'ativa',
          //       },
          //     },
          //   },
          // },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.turma.count({ where: filters }),
    ]);

    const totalPages = Math.ceil(total / limit);

    // ✅ Formatar resposta com informações adicionais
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
      // include: {
      //   matriculas: {
      //     where: {
      //       statusMatricula: 'ativa',
      //     },
      //   },
      // },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    // if (turma.matriculas.length > 0) {
    //   throw new BadRequestException('Turma possui matrículas ativas. Não pode ser removida.');
    // }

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

  // async getAlunosByTurma(turmaId: number) {
  //   this.logger.log(`📋 Buscando alunos da turma ${turmaId}...`);

  //   const turma = await this.prisma.turma.findUnique({
  //     where: { id: turmaId },
  //     include: {
  //       matriculas: {
  //         where: {
  //           ativo: true,
  //           statusMatricula: 'ativa',
  //         },
  //         include: {
  //           aluno: {
  //             include: {
  //               usuario: {
  //                 select: {
  //                   id: true,
  //                   nome: true,
  //                   apelido: true,
  //                   email: true,
  //                   avatar: true,
  //                 },
  //               },
  //             },
  //           },
  //         },
  //         orderBy: {
  //           aluno: {
  //             nome: 'asc',
  //           },
  //         },
  //       },
  //     },
  //   });

  //   if (!turma) {
  //     throw new NotFoundException('Turma não encontrada');
  //   }

  //   return turma;
  // }

  async getAlunosByCurso(
    cursoId: number,
    options: {
      page: number;
      limit: number;
      search?: string;
    },
  ) {
    this.logger.log(`📋 Buscando alunos da turma ${cursoId}...`);

    const { page, limit, search } = options;
    const skip = (page - 1) * limit;

    const turma = await this.prisma.turma.findUnique({
      where: { id: cursoId },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    // Construir filtros
    const where: any = {
      matriculas: {
        some: {
          cursoId,
          ativo: true,
          statusMatricula: 'ativa',
        },
      },
      ativo: true,
    };

    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { apelido: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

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
              cursoId,
              ativo: true,
              statusMatricula: 'ativa',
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
          },
        },
        skip,
        take: limit,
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

  async getAlunosByCursoAll(cursoId: number) {
    this.logger.log(`📋 Buscando todos os alunos da turma ${cursoId}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id: cursoId },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    return this.prisma.aluno.findMany({
      where: {
        matriculas: {
          some: {
            cursoId,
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
            cursoId,
            ativo: true,
            statusMatricula: 'ativa',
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
        },
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

}