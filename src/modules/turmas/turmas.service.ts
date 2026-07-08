import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class TurmasService {
  private readonly logger = new Logger(TurmasService.name);

  constructor(private prisma: PrismaService) {}

  async create(createTurmaDto: CreateTurmaDto) {
    this.logger.log('📝 Criando nova turma...');

    // Verificar se o professor existe
    const professor = await this.prisma.usuario.findUnique({
      where: { 
        id: Number(createTurmaDto.professorId),
        role: UserRole.professor,
      },
    });

    console.log("Prof")

    if (!professor) {
      throw new NotFoundException('Professor não encontrado');
    }

    // Verificar se já existe turma com mesmo nome e ano
    const existingTurma = await this.prisma.turma.findFirst({
      where: {
        nome: createTurmaDto.nome,
        ano: createTurmaDto.ano,
        ativo: true,
      },
    });

    if (existingTurma) {
      throw new ConflictException('Já existe uma turma com este nome e ano');
    }

    const turma = await this.prisma.turma.create({
      data: {
        nome: createTurmaDto.nome,
        ano: createTurmaDto.ano,
        turno: createTurmaDto.turno,
        professorId: Number(createTurmaDto.professorId),
        capacidade: createTurmaDto.capacidade,
        ativo: createTurmaDto.ativo ?? true,
      },
      include: {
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
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
        _count: {
          select: {
            alunos: true,
            matriculas: true,
          },
        },
      },
      orderBy: [
        { ano: 'desc' },
        { nome: 'asc' },
      ],
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando turma ${id}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id },
      include: {
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
            avatar: true,
          },
        },
        alunos: {
          where: {
            ativo: true,
          },
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
            avatar: true,
          },
        },
        matriculas: {
          where: {
            ativo: true,
            statusMatricula: 'ativa',
          },
          include: {
            aluno: {
              select: {
                id: true,
                nome: true,
                apelido: true,
              },
            },
          },
        },
        _count: {
          select: {
            alunos: true,
            matriculas: true,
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

    // Se está trocando de professor, verificar se o novo professor existe
    if (updateTurmaDto.professorId) {
      const professor = await this.prisma.usuario.findUnique({
        where: { 
          id: Number(updateTurmaDto.professorId),
          role: UserRole.professor,
        },
      });

      if (!professor) {
        throw new NotFoundException('Professor não encontrado');
      }
    }

    const updated = await this.prisma.turma.update({
      where: { id },
      data: {
        nome: updateTurmaDto.nome,
        ano: updateTurmaDto.ano,
        turno: updateTurmaDto.turno,
        professorId: Number(updateTurmaDto.professorId),
        capacidade: updateTurmaDto.capacidade,
        ativo: updateTurmaDto.ativo,
      },
      include: {
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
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
      include: {
        matriculas: {
          where: {
            statusMatricula: 'ativa',
          },
        },
        alunos: {
          where: {
            ativo: true,
          },
        },
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    // Verificar se tem alunos ou matrículas ativas
    if (turma.alunos.length > 0 || turma.matriculas.length > 0) {
      throw new BadRequestException('Turma possui alunos ou matrículas ativas. Não pode ser removida.');
    }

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
        ativo: true,
      },
    });

    this.logger.log(`✅ Status da turma ${id} alterado`);
    return updated;
  }

  async getAlunosByTurma(turmaId: string) {
    this.logger.log(`📋 Buscando alunos da turma ${turmaId}...`);

    const turma = await this.prisma.turma.findUnique({
      where: { id: Number(turmaId) },
      select: {
        id: true,
        nome: true,
        alunos: {
          where: {
            ativo: true,
          },
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
            avatar: true,
          },
          orderBy: {
            nome: 'asc',
          },
        },
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    return turma;
  }
}