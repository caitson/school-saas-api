import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(private prisma: PrismaService) { }

  sendPing(){
    return {
      message: "Gestao Escolar DigiLab GW v0.54",
      status: 200
    }
  }

  async create(createUserDto: CreateUserDto) {

    const existingUser = await this.prisma.usuario.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.senha, 10);

    return this.prisma.usuario.create({
      data: {
        nome: createUserDto.nome,
        apelido: createUserDto.apelido,
        email: createUserDto.email,
        senha: hashedPassword,
        role: createUserDto.role,
        avatar: createUserDto.avatar ?? null,
        ativo: createUserDto.ativo ?? true,
        turmaId: createUserDto.turmaId ?? null,
      },
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        ativo: true,
        dataCadastro: true,
        turmaId: true,
      },
    });
  }

  async findAll() {
    return this.prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        role: true,
        ativo: true,
        dataCadastro: true,
        turmaId: true,
        turma: {
          select: {
            nome: true,
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
      include: {
        turma: true,
        matriculas: {
          include: {
            turma: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    console.log('updateUserDto ::' ,updateUserDto)
    const user = await this.findOne(id);
    console.log('user ::' ,user)
    if (updateUserDto.senha) {
      updateUserDto.senha = await bcrypt.hash(updateUserDto.senha, 10);
    }

    return this.prisma.usuario.update({
      where: { id },
      data: updateUserDto,
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        role: true,
        ativo: true,
        dataCadastro: true,
        // turmaId: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.usuario.delete({
      where: { id },
    });
  }

  async changeStatus(id: number, ativo: boolean) {
    await this.findOne(id);
    return this.prisma.usuario.update({
      where: { id },
      data: { ativo },
    });
  }
}
