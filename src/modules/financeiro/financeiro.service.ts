import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateTransacaoDto } from './dto/create-transacao.dto';
import { UpdateTransacaoDto } from './dto/update-transacao.dto';
import { FilterTransacaoDto } from './dto/filter-transacao.dto';
import { StatusTransacao, TipoDesconto } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class FinanceiroService {
  private readonly logger = new Logger(FinanceiroService.name);

  constructor(private prisma: PrismaService) {}

  private formatTransacaoResponse(transacao: any) {
    return {
      id: transacao.id,
      tipo: transacao.tipo,
      categoria: transacao.categoria,
      descricao: transacao.descricao,
      valor: transacao.valor,
      data: transacao.data,
      formaPagamento: transacao.formaPagamento,
      status: transacao.status,
      alunoId: transacao.alunoId,
      alunoNome: transacao.aluno?.nome || transacao.aluno?.usuario?.nome || null,
      turmaId: transacao.turmaId,
      turmaNome: transacao.turma?.nome || null,
      funcionarioId: transacao.funcionarioId,
      funcionarioNome: transacao.funcionario?.nome || null,
      responsavel: transacao.responsavel,
      observacao: transacao.observacao,
      comprovante: transacao.comprovante,
      createdAt: transacao.createdAt,
      updatedAt: transacao.updatedAt,
    };
  }

  async findAll(filterDto: FilterTransacaoDto) {
    this.logger.log('📋 Listando transações com paginação...');

    const {
      tipo, categoria, status, formaPagamento,
      alunoId, turmaId, funcionarioId,
      dataInicio, dataFim, valorMin, valorMax,
      page = 1, limit = 10, sortBy = 'data', order = 'desc', search
    } = filterDto;

    const where: any = {};

    if (tipo) where.tipo = tipo;
    if (categoria) where.categoria = categoria;
    if (status) where.status = status;
    if (formaPagamento) where.formaPagamento = formaPagamento;
    if (alunoId) where.alunoId = alunoId;
    if (turmaId) where.turmaId = turmaId;
    if (funcionarioId) where.funcionarioId = funcionarioId;

    if (dataInicio || dataFim) {
      where.data = {};
      if (dataInicio) where.data.gte = new Date(dataInicio);
      if (dataFim) where.data.lte = new Date(dataFim);
    }

    if (valorMin !== undefined || valorMax !== undefined) {
      where.valor = {};
      if (valorMin !== undefined) where.valor.gte = valorMin;
      if (valorMax !== undefined) where.valor.lte = valorMax;
    }

    if (search) {
      where.OR = [
        { descricao: { contains: search, mode: 'insensitive' } },
        { responsavel: { contains: search, mode: 'insensitive' } },
        { aluno: { nome: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.transacao.findMany({
        where,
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
          funcionario: {
            select: {
              id: true,
              nome: true,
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
      this.prisma.transacao.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: data.map(t => this.formatTransacaoResponse(t)),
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
    this.logger.log('📋 Listando todas as transações...');

    const transacoes = await this.prisma.transacao.findMany({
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
        funcionario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
      },
      orderBy: { data: 'desc' },
    });

    return transacoes.map(t => this.formatTransacaoResponse(t));
  }

  async create(createTransacaoDto: CreateTransacaoDto) {
    this.logger.log('📝 Criando nova transação...');

    // Verificar aluno se existir
    if (createTransacaoDto.alunoId) {
      const aluno = await this.prisma.aluno.findUnique({
        where: { id: createTransacaoDto.alunoId },
      });
      if (!aluno) {
        throw new NotFoundException('Aluno não encontrado');
      }
    }

    // Verificar turma se existir
    if (createTransacaoDto.turmaId) {
      const turma = await this.prisma.turma.findUnique({
        where: { id: createTransacaoDto.turmaId },
      });
      if (!turma) {
        throw new NotFoundException('Turma não encontrada');
      }
    }

    // Verificar funcionário se existir
    if (createTransacaoDto.funcionarioId) {
      const funcionario = await this.prisma.funcionario.findUnique({
        where: { id: createTransacaoDto.funcionarioId },
      });
      if (!funcionario) {
        throw new NotFoundException('Funcionário não encontrado');
      }
    }

    const transacao = await this.prisma.transacao.create({
      data: {
        tipo: createTransacaoDto.tipo,
        categoria: createTransacaoDto.categoria,
        descricao: createTransacaoDto.descricao,
        valor: createTransacaoDto.valor,
        data: createTransacaoDto.data ? new Date(createTransacaoDto.data) : new Date(),
        formaPagamento: createTransacaoDto.formaPagamento,
        status: createTransacaoDto.status || StatusTransacao.pendente,
        alunoId: createTransacaoDto.alunoId,
        turmaId: createTransacaoDto.turmaId,
        funcionarioId: createTransacaoDto.funcionarioId,
        responsavel: createTransacaoDto.responsavel,
        observacao: createTransacaoDto.observacao,
        comprovante: createTransacaoDto.comprovante,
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
        funcionario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
      },
    });

    this.logger.log(`✅ Transação criada: ${transacao.id}`);
    return this.formatTransacaoResponse(transacao);
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando transação ${id}...`);

    const transacao = await this.prisma.transacao.findUnique({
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
        funcionario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
      },
    });

    if (!transacao) {
      throw new NotFoundException('Transação não encontrada');
    }

    return this.formatTransacaoResponse(transacao);
  }

  async update(id: number, updateTransacaoDto: UpdateTransacaoDto) {
    this.logger.log(`🔄 Atualizando transação ${id}...`);

    const transacao = await this.prisma.transacao.findUnique({
      where: { id },
    });

    if (!transacao) {
      throw new NotFoundException('Transação não encontrada');
    }

    const data: any = { ...updateTransacaoDto };
    const camposProibidos = ['id', 'createdAt', 'updatedAt'];
    camposProibidos.forEach(campo => delete data[campo]);

    if (updateTransacaoDto.data) {
      data.data = new Date(updateTransacaoDto.data);
    }

    const updated = await this.prisma.transacao.update({
      where: { id },
      data,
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
        funcionario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
      },
    });

    this.logger.log(`✅ Transação ${id} atualizada`);
    return this.formatTransacaoResponse(updated);
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo transação ${id}...`);

    const transacao = await this.prisma.transacao.findUnique({
      where: { id },
    });

    if (!transacao) {
      throw new NotFoundException('Transação não encontrada');
    }

    if (transacao.status === 'pago') {
      throw new BadRequestException('Transação já paga. Não pode ser removida.');
    }

    await this.prisma.transacao.delete({
      where: { id },
    });

    this.logger.log(`✅ Transação ${id} removida`);
    return { message: 'Transação removida com sucesso' };
  }

  async changeStatus(id: number, status: StatusTransacao) {
    this.logger.log(`🔄 Alterando status da transação ${id} para ${status}...`);

    const transacao = await this.prisma.transacao.findUnique({
      where: { id },
    });

    if (!transacao) {
      throw new NotFoundException('Transação não encontrada');
    }

    const updated = await this.prisma.transacao.update({
      where: { id },
      data: { status },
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
        funcionario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
      },
    });

    this.logger.log(`✅ Status da transação ${id} alterado`);
    return this.formatTransacaoResponse(updated);
  }

  async getResumo(ano?: number, mes?: number) {
    this.logger.log('📊 Gerando resumo financeiro...');

    const where: any = {};
    
    if (ano || mes !== undefined) {
      where.data = {};
      if (ano) {
        where.data.gte = new Date(ano, 0, 1);
        where.data.lte = new Date(ano, 11, 31);
      }
      if (mes !== undefined && mes >= 0 && mes <= 11) {
        const anoRef = ano || new Date().getFullYear();
        where.data.gte = new Date(anoRef, mes, 1);
        where.data.lte = new Date(anoRef, mes + 1, 0);
      }
    }

    const [totalReceitas, totalDespesas, pendentes, porCategoria] = await Promise.all([
      this.prisma.transacao.aggregate({
        where: { ...where, tipo: 'receita', status: 'pago' },
        _sum: { valor: true },
      }),
      this.prisma.transacao.aggregate({
        where: { ...where, tipo: 'despesa', status: 'pago' },
        _sum: { valor: true },
      }),
      this.prisma.transacao.aggregate({
        where: { ...where, status: 'pendente' },
        _sum: { valor: true },
      }),
      this.prisma.transacao.groupBy({
        by: ['categoria', 'tipo'],
        where,
        _sum: { valor: true },
        _count: true,
      }),
    ]);

    const receitasValor = totalReceitas._sum.valor || 0;
    const despesasValor = totalDespesas._sum.valor || 0;
    const pendentesValor = pendentes._sum.valor || 0;

    return {
      periodo: {
        ano: ano || new Date().getFullYear(),
        mes: mes !== undefined ? mes + 1 : 'Anual',
      },
      totalReceitas: receitasValor,
      totalDespesas: despesasValor,
      saldo: (Number(receitasValor) - Number(despesasValor)),
      pendentes: pendentesValor,
      porCategoria: porCategoria.map((item: any) => ({
        categoria: item.categoria,
        tipo: item.tipo,
        total: item._sum.valor || 0,
        quantidade: item._count,
      })),
    };
  }

  async getSaldoAluno(alunoId: number) {
    this.logger.log(`📊 Buscando saldo do aluno ${alunoId}...`);

    const transacoes = await this.prisma.transacao.findMany({
      where: {
        alunoId,
        status: { in: ['pago', 'pendente'] },
      },
    });

    const totalPago = transacoes
      .filter(t => t.status === 'pago')
      .reduce((sum, t) => (Number(sum) + Number(t.valor)), 0);

    const totalPendente = transacoes
      .filter(t => t.status === 'pendente')
      .reduce((sum, t) => (Number(sum) + Number(t.valor)), 0);

    return {
      alunoId,
      totalPago,
      totalPendente,
      saldo: totalPendente - totalPago,
    };
  }

  async registrarPagamento(createTransacaoDto: CreateTransacaoDto) {
  const transacao = await this.create(createTransacaoDto);

  // 2. Se tiver faturaId, atualiza a fatura
  if (createTransacaoDto.faturaId) {
    await this.atualizarFaturaAposPagamento(
      createTransacaoDto.faturaId,
      createTransacaoDto.valor
    );
  }

  return transacao;
}

private async atualizarFaturaAposPagamento(faturaId: number, valorPago: number) {
  const fatura = await this.prisma.fatura.findUnique({
    where: { id: faturaId },
  });
  if (!fatura) throw new NotFoundException('Fatura não encontrada');

  const novoValorPago = Number(fatura.valorPago) + Number(valorPago);
  const status = novoValorPago >= Number(fatura.valorFinal) ? 'pago' : 'parcial';

  await this.prisma.fatura.update({
    where: { id: faturaId },
    data: {
      valorPago: novoValorPago,
      status,
    },
  });
}

async aplicarDesconto(faturaId: number, tipo: TipoDesconto, valor: number) {
  const fatura = await this.prisma.fatura.findUnique({
    where: { id: faturaId },
  });
  if (!fatura) throw new NotFoundException('Fatura não encontrada');

  let desconto = 0;
  if (tipo === 'percentual') {
    desconto = (Number(fatura.valorOriginal) * valor) / 100;
  } else {
    desconto = valor;
  }

  const valorFinal = Number(fatura.valorOriginal) - desconto;

  return this.prisma.fatura.update({
    where: { id: faturaId },
    data: {
      descontoTipo: tipo,
      descontoValor: desconto,
      valorFinal,
    },
  });
}

async adicionarItem(matriculaId: number, nome: string, valor: number, quantidade: number = 1) {
  const matricula = await this.prisma.matricula.findUnique({
    where: { id: matriculaId },
  });
  if (!matricula) throw new NotFoundException('Matrícula não encontrada');

  return this.prisma.itemMatricula.create({
    data: {
      matriculaId,
      nome,
      valor,
      quantidade,
      valorTotal: valor * quantidade,
    },
  });
}
}