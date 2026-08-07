import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { CreateFuncionarioDto } from './dto/create-funcionario.dto';
import { UpdateFuncionarioDto } from './dto/update-funcionario.dto';
import { FilterFuncionarioDto } from './dto/filter-funcionario.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class RhService {
  private readonly logger = new Logger(RhService.name);

  constructor(private prisma: PrismaService) {}

  private formatFuncionarioResponse(funcionario: any) {
    return {
      id: funcionario.id,
      nome: funcionario.nome,
      email: funcionario.email,
      telefone: funcionario.telefone,
      nif: funcionario.nif,
      dataNascimento: funcionario.dataNascimento,
      cargo: funcionario.cargo,
      departamento: funcionario.departamento,
      salario: funcionario.salario,
      dataAdmissao: funcionario.dataAdmissao,
      dataDemissao: funcionario.dataDemissao,
      ativo: funcionario.ativo,
      formacao: funcionario.formacao,
      especialidade: funcionario.especialidade,
      observacao: funcionario.observacao,
      createdAt: funcionario.createdAt,
      updatedAt: funcionario.updatedAt,
      usuario: funcionario.usuario ? {
        id: funcionario.usuario.id,
        nome: funcionario.usuario.nome,
        email: funcionario.usuario.email,
        role: funcionario.usuario.role,
        ativo: funcionario.usuario.ativo,
      } : null,
      temUsuario: !!funcionario.usuario,
    };
  }

  async findAll(filterDto: FilterFuncionarioDto) {
    this.logger.log('📋 Listando funcionários com paginação...');

    const {
      nome, email, cargo, departamento, ativo, temUsuario, usuarioId,
      page = 1, limit = 10, sortBy = 'nome', order = 'asc', search
    } = filterDto;

    const where: any = {};

    if (nome) where.nome = { contains: nome, mode: 'insensitive' };
    if (email) where.email = { contains: email, mode: 'insensitive' };
    if (cargo) where.cargo = cargo;
    if (departamento) where.departamento = departamento;
    if (ativo !== undefined) where.ativo = ativo;
    if (usuarioId) where.usuarioId = usuarioId;
    
    if (temUsuario !== undefined) {
      where.usuarioId = temUsuario ? { not: null } : null;
    }

    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { nif: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.funcionario.findMany({
        where,
        include: {
          usuario: {
            select: {
              id: true,
              nome: true,
              email: true,
              role: true,
              ativo: true,
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.funcionario.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: data.map(f => this.formatFuncionarioResponse(f)),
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
    this.logger.log('📋 Listando todos os funcionários...');

    const funcionarios = await this.prisma.funcionario.findMany({
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
      },
      orderBy: { nome: 'asc' },
    });

    return funcionarios.map(f => this.formatFuncionarioResponse(f));
  }

  async create(createFuncionarioDto: CreateFuncionarioDto) {
    this.logger.log('📝 Criando novo funcionário...');

    if (createFuncionarioDto.nif) {
      const existing = await this.prisma.funcionario.findUnique({
        where: { nif: createFuncionarioDto.nif },
      });
      if (existing) {
        throw new ConflictException('NIF já cadastrado');
      }
    }

    if (createFuncionarioDto.email) {
      const existing = await this.prisma.funcionario.findUnique({
        where: { email: createFuncionarioDto.email },
      });
      if (existing) {
        throw new ConflictException('Email já cadastrado');
      }
    }

    if (createFuncionarioDto.usuarioId) {
      const usuario = await this.prisma.usuario.findUnique({
        where: { id: createFuncionarioDto.usuarioId },
      });
      if (!usuario) {
        throw new NotFoundException('Usuário não encontrado');
      }
    }

    const funcionario = await this.prisma.funcionario.create({
      data: {
        nome: createFuncionarioDto.nome,
        apelido: createFuncionarioDto.apelido,
        email: createFuncionarioDto.email,
        telefone: createFuncionarioDto.telefone,
        nif: createFuncionarioDto.nif,
        dataNascimento: createFuncionarioDto.dataNascimento ? new Date(createFuncionarioDto.dataNascimento) : null,
        cargo: createFuncionarioDto.cargo,
        departamento: createFuncionarioDto.departamento,
        salario: createFuncionarioDto.salario,
        dataAdmissao: createFuncionarioDto.dataAdmissao ? new Date(createFuncionarioDto.dataAdmissao) : new Date(),
        ativo: createFuncionarioDto.ativo ?? true,
        formacao: createFuncionarioDto.formacao,
        especialidade: createFuncionarioDto.especialidade,
        observacao: createFuncionarioDto.observacao,
        usuarioId: createFuncionarioDto.usuarioId,
      },
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
      },
    });

    this.logger.log(`✅ Funcionário criado: ${funcionario.id}`);
    return this.formatFuncionarioResponse(funcionario);
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando funcionário ${id}...`);

    const funcionario = await this.prisma.funcionario.findUnique({
      where: { id },
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
        transacoes: {
          select: {
            id: true,
            valor: true,
            data: true,
            status: true,
          },
          orderBy: { data: 'desc' },
          take: 5,
        },
      },
    });

    if (!funcionario) {
      throw new NotFoundException('Funcionário não encontrado');
    }

    return this.formatFuncionarioResponse(funcionario);
  }

  async update(id: number, updateFuncionarioDto: UpdateFuncionarioDto) {
    this.logger.log(`🔄 Atualizando funcionário ${id}...`);

    const funcionario = await this.prisma.funcionario.findUnique({
      where: { id },
    });

    if (!funcionario) {
      throw new NotFoundException('Funcionário não encontrado');
    }

    const data: any = { ...updateFuncionarioDto };
    const camposProibidos = ['id', 'createdAt', 'updatedAt'];
    camposProibidos.forEach(campo => delete data[campo]);

    if (updateFuncionarioDto.dataNascimento) {
      data.dataNascimento = new Date(updateFuncionarioDto.dataNascimento);
    }

    if (updateFuncionarioDto.dataAdmissao) {
      data.dataAdmissao = new Date(updateFuncionarioDto.dataAdmissao);
    }

    if (updateFuncionarioDto.dataDemissao) {
      data.dataDemissao = new Date(updateFuncionarioDto.dataDemissao);
    }

    if (updateFuncionarioDto.usuarioId) {
      const usuario = await this.prisma.usuario.findUnique({
        where: { id: updateFuncionarioDto.usuarioId },
      });
      if (!usuario) {
        throw new NotFoundException('Usuário não encontrado');
      }
    }

    const updated = await this.prisma.funcionario.update({
      where: { id },
      data,
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
      },
    });

    this.logger.log(`✅ Funcionário ${id} atualizado`);
    return this.formatFuncionarioResponse(updated);
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo funcionário ${id}...`);

    const funcionario = await this.prisma.funcionario.findUnique({
      where: { id },
      include: {
        transacoes: {
          where: {
            status: 'pendente',
          },
        },
      },
    });

    if (!funcionario) {
      throw new NotFoundException('Funcionário não encontrado');
    }

    if (funcionario.transacoes.length > 0) {
      throw new BadRequestException('Funcionário possui transações pendentes. Não pode ser removido.');
    }

    await this.prisma.funcionario.delete({
      where: { id },
    });

    this.logger.log(`✅ Funcionário ${id} removido`);
    return { message: 'Funcionário removido com sucesso' };
  }

  async changeStatus(id: number, ativo: boolean) {
    this.logger.log(`🔄 Alterando status do funcionário ${id} para ${ativo}...`);

    const funcionario = await this.prisma.funcionario.findUnique({
      where: { id },
    });

    if (!funcionario) {
      throw new NotFoundException('Funcionário não encontrado');
    }

    const updated = await this.prisma.funcionario.update({
      where: { id },
      data: { ativo },
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            role: true,
            ativo: true,
          },
        },
      },
    });

    this.logger.log(`✅ Status do funcionário ${id} alterado`);
    return this.formatFuncionarioResponse(updated);
  }
}