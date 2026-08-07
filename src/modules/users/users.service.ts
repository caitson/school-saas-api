import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger, ServiceUnavailableException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'prisma/prisma.service';
import { FilterUserDto } from './dto/filter-user.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private prisma: PrismaService) { }

  async create(createUserDto: CreateUserDto) {
    this.logger.log('📝 Criando novo usuário...');

    const existingUser = await this.prisma.usuario.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.senha, 10);

    const user = await this.prisma.usuario.create({
      data: {
        nome: createUserDto.nome,
        apelido: createUserDto.apelido,
        email: createUserDto.email,
        senha: hashedPassword,
        role: createUserDto.role,
        ativo: createUserDto.ativo ?? true,
        avatar: createUserDto.avatar || null,
      },
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        role: true,
        avatar: true,
        ativo: true,
        dataCadastro: true,
      },
    });

    this.logger.log(`✅ Usuário criado: ${user.id}`);
    return user;
  }

  async findAll(filterDto: FilterUserDto) {
    this.logger.log('📋 Listando usuários com paginação...');

    const {
      nome, email, role, ativo, alunoId, hasAluno,
      page = 1, limit = 10, sortBy = 'dataCadastro', order = 'desc', search
    } = filterDto;

    const where: any = {};

    if (nome) where.nome = { contains: nome, mode: 'insensitive' };
    if (email) where.email = { contains: email, mode: 'insensitive' };
    if (role) where.role = role;
    if (ativo !== undefined) where.ativo = ativo;

    if (hasAluno !== undefined) {
      where.aluno = hasAluno ? { isNot: null } : { is: null };
    }

    if (alunoId) {
      where.aluno = { id: alunoId };
    }

    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { apelido: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.usuario.findMany({
        where,
        select: {
          id: true,
          nome: true,
          apelido: true,
          email: true,
          role: true,
          avatar: true,
          ativo: true,
          createdAt: true,
          updatedAt: true,
          aluno: {
            select: {
              id: true,
              nome: true,
              apelido: true,
              email: true,
              telefone: true,
            },
          },
          planejamentos: {
            select: {
              id: true,
              disciplina: {
                select: {
                  id: true,
                  nome: true,
                  codigo: true,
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
            take: 5,
          },
        },
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy]: order,
        },
      }),
      this.prisma.usuario.count({ where }),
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

  async findAllWithoutPagination(profil?: string) {
    console.log("Role :: ", profil)
    const where: any = {};

    if (profil) {
      const validRoles = ['admin', 'professor', 'aluno', 'secretaria', 'rh', 'financeiro'];
      if (validRoles.includes(profil)) {
        where.role = profil;
      } else {
        throw new BadRequestException(`Role inválida: ${profil}`);
      }
    }

    this.logger.log('📋 Listando todos os usuários...');

    return this.prisma.usuario.findMany({
      where,
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        role: true,
        avatar: true,
        ativo: true,
        createdAt: true,
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
        planejamentos: {
          select: {
            id: true,
            disciplina: true,
            turma: {
              select: {
                id: true,
                nome: true,
              },
            },
          },
        },
      },
    });
  }

  async findOne(id: number) {
    
    try {
      const user = await this.prisma.usuario.findUnique({
        where: { id },
        select: {
          id: true,
          nome: true,
          apelido: true,
          email: true,
          role: true,
          avatar: true,
          ativo: true,
          createdAt: true,
          updatedAt: true,
          aluno: {
            select: {
              id: true,
              nome: true,
              apelido: true,
              email: true,
              telefone: true,
              endereco: true,
            },
          },
          planejamentos: {
            select: {
              id: true,
              disciplina: true,
              turma: {
                select: {
                  id: true,
                  nome: true,
                  ano: true,
                },
              },
            },
          },
        },
      });

      if (!user) {
        throw new NotFoundException('Usuário não encontrado');
      }

      return user;
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'ECONNREFUSED') {
        this.logger.error('Banco de dados indisponível', error);
        throw new ServiceUnavailableException('O banco de dados está temporariamente indisponível');
      }
      throw error;
    }
  }

  async findByEmail(email: string) {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    this.logger.log(`🔄 Atualizando usuário ${id}...`);

    const user = await this.prisma.usuario.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const data: any = {};

    if (updateUserDto.nome) data.nome = updateUserDto.nome;
    if (updateUserDto.apelido) data.apelido = updateUserDto.apelido;
    if (updateUserDto.email) data.email = updateUserDto.email;
    if (updateUserDto.role) data.role = updateUserDto.role;
    if (updateUserDto.avatar !== undefined) data.avatar = updateUserDto.avatar;
    if (updateUserDto.ativo !== undefined) data.ativo = updateUserDto.ativo;

    if (updateUserDto.senha) {
      data.senha = await bcrypt.hash(updateUserDto.senha, 10);
    }

    // Remover campos que não podem ser atualizados
    delete data.id;
    delete data.dataCadastro;
    delete data.createdAt;
    delete data.updatedAt;

    const updated = await this.prisma.usuario.update({
      where: { id },
      data,
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        role: true,
        avatar: true,
        ativo: true,
        updatedAt: true,
      },
    });

    this.logger.log(`✅ Usuário ${id} atualizado`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo usuário ${id}...`);

    const user = await this.prisma.usuario.findUnique({
      where: { id },
      include: {
        aluno: true,
        planejamentos: true,
        notas: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    if (user.aluno) {
      throw new BadRequestException('Usuário está vinculado a um aluno. Remova o aluno primeiro.');
    }

    if (user.planejamentos.length > 0) {
      throw new BadRequestException('Usuário está vinculado a planejamentos. Não pode ser removido.');
    }

    if (user.notas.length > 0) {
      throw new BadRequestException('Usuário está vinculado a notas. Não pode ser removido.');
    }

    await this.prisma.usuario.delete({
      where: { id },
    });

    this.logger.log(`✅ Usuário ${id} removido`);
    return { message: 'Usuário removido com sucesso' };
  }

  async changeStatus(id: number, ativo: boolean) {
    this.logger.log(`🔄 Alterando status do usuário ${id} para ${ativo}...`);

    const user = await this.prisma.usuario.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data: { ativo },
      select: {
        id: true,
        nome: true,
        email: true,
        role: true,
        ativo: true,
      },
    });

    this.logger.log(`✅ Status do usuário ${id} alterado`);
    return updated;
  }

  async findByEmailWithPassword(email: string) {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  async updatePassword(userId: number, hashedPassword: string) {
    return this.prisma.usuario.update({
      where: { id: userId },
      data: { senha: hashedPassword },
    });
  }
}