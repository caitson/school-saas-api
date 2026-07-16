import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateComunicadoDto } from './dto/create-comunicado.dto';
import { UpdateComunicadoDto } from './dto/update-comunicado.dto';
import { FilterComunicadoDto } from './dto/filter-comunicado.dto';
import { StatusComunicado } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class ComunicadosService {
  private readonly logger = new Logger(ComunicadosService.name);

  constructor(private prisma: PrismaService) {}

  // ✅ MÉTODO PARA FORMATAR RESPOSTA
  private formatComunicadoResponse(comunicado: any) {
    return {
      id: comunicado.id,
      titulo: comunicado.titulo,
      tipo: comunicado.tipo,
      remetenteId: comunicado.remetenteId,
      remetente: comunicado.remetente ? {
        id: comunicado.remetente.id,
        nome: comunicado.remetente.nome,
        apelido: comunicado.remetente.apelido,
        email: comunicado.remetente.email,
      } : null,
      destinatario: comunicado.destinatario,
      destinatarioNome: comunicado.destinatarioNome || this.getDestinatarioLabel(comunicado.destinatario),
      mensagem: comunicado.mensagem,
      data: comunicado.data,
      status: comunicado.status,
      enviado: comunicado.enviado,
      dataEnvio: comunicado.dataEnvio,
      dataLeitura: comunicado.dataLeitura,
      lidoPor: comunicado.lidoPor,
      observacao: comunicado.observacao,
      createdAt: comunicado.createdAt,
      updatedAt: comunicado.updatedAt,
      anexos: comunicado.anexos?.map((a: any) => ({
        id: a.id,
        nome: a.nome,
        url: a.url,
        tamanho: a.tamanho,
        tipo: a.tipo,
      })) || [],
      respostas: comunicado.respostas?.map((r: any) => ({
        id: r.id,
        usuario: r.usuario ? {
          id: r.usuario.id,
          nome: r.usuario.nome,
          apelido: r.usuario.apelido,
        } : null,
        mensagem: r.mensagem,
        createdAt: r.createdAt,
      })) || [],
      visualizacoes: comunicado.visualizacoes?.length || 0,
    };
  }

  // ✅ MÉTODO PARA OBTER LABEL DO DESTINATÁRIO
  private getDestinatarioLabel(destinatario: string): string {
    const labels: Record<string, string> = {
      'todos-alunos': 'Todos os alunos',
      'todos-professores': 'Todos os professores',
      'todos-funcionarios': 'Todos os funcionários',
      'todos-pais': 'Todos os pais',
      'todos-responsaveis': 'Todos os responsáveis',
      'todos': 'Todos',
    };

    // Verificar se é turma
    if (destinatario.startsWith('turma-')) {
      return `Turma ${destinatario.replace('turma-', '')}`;
    }

    // Verificar se é aluno
    if (destinatario.startsWith('aluno-')) {
      return `Aluno ${destinatario.replace('aluno-', '')}`;
    }

    return labels[destinatario] || destinatario;
  }

  // ✅ LISTAR COM PAGINAÇÃO E FILTROS
  async findAll(filterDto: FilterComunicadoDto) {
    this.logger.log('📋 Listando comunicados com paginação...');

    const {
      titulo, tipo, remetenteId, destinatario, status, enviado, 
      dataInicio, dataFim, naoLido,
      page = 1, limit = 10, sortBy = 'data', order = 'desc', search
    } = filterDto;

    const where: any = {};

    if (titulo) where.titulo = { contains: titulo, mode: 'insensitive' };
    if (tipo) where.tipo = tipo;
    if (remetenteId) where.remetenteId = remetenteId;
    if (destinatario) where.destinatario = { contains: destinatario, mode: 'insensitive' };
    if (status) where.status = status;
    if (enviado !== undefined) where.enviado = enviado;

    if (dataInicio || dataFim) {
      where.data = {};
      if (dataInicio) where.data.gte = new Date(dataInicio);
      if (dataFim) where.data.lte = new Date(dataFim);
    }

    // Filtro para não lidos
    if (naoLido) {
      where.status = { not: 'lido' };
    }

    if (search) {
      where.OR = [
        { titulo: { contains: search, mode: 'insensitive' } },
        { mensagem: { contains: search, mode: 'insensitive' } },
        { remetente: { nome: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.comunicado.findMany({
        where,
        include: {
          remetente: {
            select: {
              id: true,
              nome: true,
              apelido: true,
              email: true,
            },
          },
          anexos: true,
          respostas: {
            include: {
              usuario: {
                select: {
                  id: true,
                  nome: true,
                  apelido: true,
                },
              },
            },
            orderBy: {
              createdAt: 'desc',
            },
            take: 5,
          },
          visualizacoes: {
            select: {
              id: true,
              usuarioId: true,
            },
          },
          _count: {
            select: {
              respostas: true,
              visualizacoes: true,
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.comunicado.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: data.map(c => this.formatComunicadoResponse(c)),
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

  // ✅ LISTAR SEM PAGINAÇÃO
  async findAllWithoutPagination() {
    this.logger.log('📋 Listando todos os comunicados...');

    const comunicados = await this.prisma.comunicado.findMany({
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
        respostas: {
          include: {
            usuario: {
              select: {
                id: true,
                nome: true,
                apelido: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        visualizacoes: true,
      },
      orderBy: { data: 'desc' },
    });

    return comunicados.map(c => this.formatComunicadoResponse(c));
  }

  // ✅ CRIAR COMUNICADO
  async create(createComunicadoDto: CreateComunicadoDto) {
    this.logger.log('📝 Criando novo comunicado...');

    const remetente = await this.prisma.usuario.findUnique({
      where: { id: createComunicadoDto.remetenteId },
    });

    if (!remetente) {
      throw new NotFoundException('Remetente não encontrado');
    }

    const comunicado = await this.prisma.comunicado.create({
      data: {
        titulo: createComunicadoDto.titulo,
        tipo: createComunicadoDto.tipo,
        remetenteId: createComunicadoDto.remetenteId,
        destinatario: createComunicadoDto.destinatario,
        destinatarioNome: createComunicadoDto.destinatarioNome || 
          this.getDestinatarioLabel(createComunicadoDto.destinatario),
        mensagem: createComunicadoDto.mensagem,
        status: createComunicadoDto.status || StatusComunicado.rascunho,
        enviado: createComunicadoDto.enviado || false,
        dataEnvio: createComunicadoDto.dataEnvio ? new Date(createComunicadoDto.dataEnvio) : null,
        observacao: createComunicadoDto.observacao,
        // Anexos seriam criados em um endpoint separado
      },
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
      },
    });

    this.logger.log(`✅ Comunicado criado: ${comunicado.id}`);
    return this.formatComunicadoResponse(comunicado);
  }

  // ✅ BUSCAR COMUNICADO POR ID
  async findOne(id: number) {
    this.logger.log(`🔍 Buscando comunicado ${id}...`);

    const comunicado = await this.prisma.comunicado.findUnique({
      where: { id },
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
        respostas: {
          include: {
            usuario: {
              select: {
                id: true,
                nome: true,
                apelido: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        visualizacoes: {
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
    });

    if (!comunicado) {
      throw new NotFoundException('Comunicado não encontrado');
    }

    return this.formatComunicadoResponse(comunicado);
  }

  // ✅ ATUALIZAR COMUNICADO
  async update(id: number, updateComunicadoDto: UpdateComunicadoDto) {
    this.logger.log(`🔄 Atualizando comunicado ${id}...`);

    const comunicado = await this.prisma.comunicado.findUnique({
      where: { id },
    });

    if (!comunicado) {
      throw new NotFoundException('Comunicado não encontrado');
    }

    // Se já foi enviado, não pode mais editar
    if (comunicado.enviado) {
      throw new BadRequestException('Comunicado já enviado. Não pode ser editado.');
    }

    const data: any = { ...updateComunicadoDto };
    
    // Remover campos que não podem ser atualizados
    const camposProibidos = ['id', 'createdAt', 'updatedAt', 'data', 'remetente'];
    camposProibidos.forEach(campo => delete data[campo]);

    if (updateComunicadoDto.dataEnvio) {
      data.dataEnvio = new Date(updateComunicadoDto.dataEnvio);
    }

    const updated = await this.prisma.comunicado.update({
      where: { id },
      data,
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
      },
    });

    this.logger.log(`✅ Comunicado ${id} atualizado`);
    return this.formatComunicadoResponse(updated);
  }

  // ✅ ENVIAR COMUNICADO
  async enviar(id: number) {
    this.logger.log(`📤 Enviando comunicado ${id}...`);

    const comunicado = await this.prisma.comunicado.findUnique({
      where: { id },
    });

    if (!comunicado) {
      throw new NotFoundException('Comunicado não encontrado');
    }

    if (comunicado.enviado) {
      throw new BadRequestException('Comunicado já foi enviado');
    }

    const updated = await this.prisma.comunicado.update({
      where: { id },
      data: {
        enviado: true,
        status: StatusComunicado.enviado,
        dataEnvio: new Date(),
      },
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
      },
    });

    // TODO: Implementar lógica de envio (email, notificação, etc.)

    this.logger.log(`✅ Comunicado ${id} enviado`);
    return this.formatComunicadoResponse(updated);
  }

  // ✅ MARCAR COMO LIDO
  async marcarLido(id: number, usuarioId: number) {
    this.logger.log(`👀 Marcando comunicado ${id} como lido pelo usuário ${usuarioId}...`);

    const comunicado = await this.prisma.comunicado.findUnique({
      where: { id },
    });

    if (!comunicado) {
      throw new NotFoundException('Comunicado não encontrado');
    }

    // Registrar visualização
    await this.prisma.comunicadoVisualizacao.upsert({
      where: {
        comunicadoId_usuarioId: {
          comunicadoId: id,
          usuarioId,
        },
      },
      update: {
        visualizadoEm: new Date(),
      },
      create: {
        comunicadoId: id,
        usuarioId,
        visualizadoEm: new Date(),
      },
    });

    // Contar visualizações e atualizar status se todos leram
    const totalVisualizacoes = await this.prisma.comunicadoVisualizacao.count({
      where: { comunicadoId: id },
    });

    const updated = await this.prisma.comunicado.update({
      where: { id },
      data: {
        lidoPor: totalVisualizacoes,
        status: StatusComunicado.lido,
      },
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
      },
    });

    this.logger.log(`✅ Comunicado ${id} marcado como lido`);
    return this.formatComunicadoResponse(updated);
  }

  // ✅ REMOVER COMUNICADO
  async remove(id: number) {
    this.logger.log(`🗑️ Removendo comunicado ${id}...`);

    const comunicado = await this.prisma.comunicado.findUnique({
      where: { id },
    });

    if (!comunicado) {
      throw new NotFoundException('Comunicado não encontrado');
    }

    await this.prisma.comunicado.delete({
      where: { id },
    });

    this.logger.log(`✅ Comunicado ${id} removido`);
    return { message: 'Comunicado removido com sucesso' };
  }

  // ✅ BUSCAR COMUNICADOS POR DESTINATÁRIO
  async getByDestinatario(destinatario: string) {
    this.logger.log(`📋 Buscando comunicados para ${destinatario}...`);

    const comunicados = await this.prisma.comunicado.findMany({
      where: {
        destinatario,
        enviado: true,
      },
      include: {
        remetente: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        anexos: true,
        respostas: {
          include: {
            usuario: {
              select: {
                id: true,
                nome: true,
                apelido: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 3,
        },
      },
      orderBy: { data: 'desc' },
    });

    return comunicados.map(c => this.formatComunicadoResponse(c));
  }

  // ✅ ADICIONAR RESPOSTA
  async adicionarResposta(comunicadoId: number, usuarioId: number, mensagem: string) {
    this.logger.log(`💬 Adicionando resposta ao comunicado ${comunicadoId}...`);

    const comunicado = await this.prisma.comunicado.findUnique({
      where: { id: comunicadoId },
    });

    if (!comunicado) {
      throw new NotFoundException('Comunicado não encontrado');
    }

    const resposta = await this.prisma.comunicadoResposta.create({
      data: {
        comunicadoId,
        usuarioId,
        mensagem,
      },
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
    });

    this.logger.log(`✅ Resposta adicionada ao comunicado ${comunicadoId}`);
    return {
      id: resposta.id,
      usuario: resposta.usuario,
      mensagem: resposta.mensagem,
      createdAt: resposta.createdAt,
    };
  }

  // ✅ OBTER ESTATÍSTICAS
  async getEstatisticas() {
    this.logger.log('📊 Buscando estatísticas de comunicados...');

    const [total, enviados, lidos, porTipo] = await Promise.all([
      this.prisma.comunicado.count(),
      this.prisma.comunicado.count({ where: { enviado: true } }),
      this.prisma.comunicado.count({ where: { status: StatusComunicado.lido } }),
      this.prisma.comunicado.groupBy({
        by: ['tipo'],
        _count: true,
      }),
    ]);

    return {
      total,
      enviados,
      lidos,
      pendentes: total - enviados,
      porTipo: porTipo.map((item: any) => ({
        tipo: item.tipo,
        quantidade: item._count,
      })),
    };
  }
}