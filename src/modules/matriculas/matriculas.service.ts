import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { UserRole, StatusMatricula } from '@prisma/client';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';
import { of } from 'rxjs';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class MatriculasService {
  private readonly logger = new Logger(MatriculasService.name);

  constructor(private prisma: PrismaService) {}

  async create(createMatriculaDto: CreateMatriculaDto) {
    this.logger.log('📝 Criando nova matrícula...');

    // Verificar se o aluno existe
    const aluno = await this.prisma.usuario.findUnique({
      where: { 
        id: Number(createMatriculaDto.alunoId),
        role: UserRole.aluno,
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    // Verificar se a turma existe
    const turma = await this.prisma.turma.findUnique({
      where: { id: Number(createMatriculaDto.turmaId) },
      include: {
        _count: {
          select: {
            alunos: true,
          },
        },
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    // Verificar capacidade da turma
    if (turma._count.alunos >= turma.capacidade) {
      throw new BadRequestException('Turma está lotada');
    }

    // Verificar se aluno já está matriculado nesta turma no mesmo ano
    const existingMatricula = await this.prisma.matricula.findFirst({
      where: {
        alunoId: Number(createMatriculaDto.alunoId),
        turmaId: Number(createMatriculaDto.turmaId),
        anoLetivo: createMatriculaDto.anoLetivo,
        ativo: true,
      },
    });

    if (existingMatricula) {
      throw new ConflictException('Aluno já está matriculado nesta turma neste ano letivo');
    }

    // Gerar número de matrícula
    const numeroMatricula = this.gerarNumeroMatricula();

    const matricula = await this.prisma.matricula.create({
      data: {
        alunoId: Number(createMatriculaDto.alunoId),
        turmaId: Number(createMatriculaDto.turmaId),
        anoLetivo: createMatriculaDto.anoLetivo,
        valorMensalidade: createMatriculaDto.valorMensalidade,
        desconto: createMatriculaDto.desconto,
        formaPagamento: createMatriculaDto.formaPagamento!,
        statusMatricula: createMatriculaDto.statusMatricula ?? StatusMatricula.pendente,
        observacao: createMatriculaDto.observacao,
        numeroMatricula,
      },
      include: {
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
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
      },
    });

    // Atualizar turmaId do aluno
    await this.prisma.usuario.update({
      where: { id: Number(createMatriculaDto.alunoId) },
      data: { turmaId: Number(createMatriculaDto.turmaId) },
    });

    this.logger.log(`✅ Matrícula criada: ${matricula.id}`);
    return matricula;
  }

  async findAll() {
    this.logger.log('📋 Listando todas as matrículas...');

    return this.prisma.matricula.findMany({
      where: {
        ativo: true,
      },
      include: {
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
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
      },
      orderBy: [
        { anoLetivo: 'desc' },
        { dataMatricula: 'desc' },
      ],
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
      include: {
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
            avatar: true,
          },
        },
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
            turno: true,
            professor: {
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

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    return matricula;
  }

  async findMatriculasByAluno(alunoId: number) {
    this.logger.log(`📋 Buscando matrículas do aluno ${alunoId}...`);

    return this.prisma.matricula.findMany({
      where: {
        alunoId,
        ativo: true,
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
      },
      orderBy: {
        anoLetivo: 'desc',
      },
    });
  }

  async findMatriculasByTurma(turmaId: number) {
    this.logger.log(`📋 Buscando matrículas da turma ${turmaId}...`);

    return this.prisma.matricula.findMany({
      where: {
        turmaId,
        ativo: true,
      },
      include: {
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
            email: true,
          },
        },
      },
      orderBy: {
        aluno: {
          nome: 'asc',
        },
      },
    });
  }

  async update(id: number, updateMatriculaDto: UpdateMatriculaDto) {
    this.logger.log(`🔄 Atualizando matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
    });

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    // Se está mudando de turma, verificar capacidade
    if (Number(updateMatriculaDto.turmaId) && Number(updateMatriculaDto.turmaId) !== Number(matricula.turmaId)) {
      const turma = await this.prisma.turma.findUnique({
        where: { id: Number(updateMatriculaDto.turmaId) },
        include: {
          _count: {
            select: {
              alunos: true,
            },
          },
        },
      });

      if (!turma) {
        throw new NotFoundException('Turma não encontrada');
      }

      if (turma._count.alunos >= turma.capacidade) {
        throw new BadRequestException('Turma está lotada');
      }

      // Atualizar turmaId do aluno
      await this.prisma.usuario.update({
        where: { id: matricula.alunoId },
        data: { turmaId: Number(updateMatriculaDto.turmaId) },
      });
    }

    const updated = await this.prisma.matricula.update({
      where: { id },
      data: {
        turmaId: Number(updateMatriculaDto.turmaId),
        statusMatricula: updateMatriculaDto.statusMatricula,
        valorMensalidade: updateMatriculaDto.valorMensalidade,
        desconto: updateMatriculaDto.desconto,
        formaPagamento: updateMatriculaDto.formaPagamento,
        observacao: updateMatriculaDto.observacao,
        dataRenovacao: updateMatriculaDto.statusMatricula === 'ativa' ? new Date() : undefined,
      },
      include: {
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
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
    });

    this.logger.log(`✅ Matrícula ${id} atualizada`);
    return updated;
  }

  async cancel(id: number) {
    this.logger.log(`🗑️ Cancelando matrícula ${id}...`);

    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
    });

    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    if (matricula.statusMatricula === 'cancelada') {
      throw new BadRequestException('Matrícula já está cancelada');
    }

    const updated = await this.prisma.matricula.update({
      where: { id },
      data: {
        statusMatricula: StatusMatricula.cancelada,
        ativo: false,
      },
      include: {
        aluno: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
        turma: {
          select: {
            id: true,
            nome: true,
          },
        },
      },
    });

    // Remover aluno da turma
    await this.prisma.usuario.update({
      where: { id: matricula.alunoId },
      data: { turmaId: null },
    });

    this.logger.log(`✅ Matrícula ${id} cancelada`);
    return updated;
  }

  remove(id: number){
    return of({ success: true, message: 'Removido com sucesso id'+id })
  }

  private gerarNumeroMatricula(): string {
    const ano = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `MAT-${ano}-${random}`;
  }
}