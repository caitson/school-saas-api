import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { StatusPlanejamento } from '@prisma/client';
import { CreatePlanoAulaDto } from './dto/create-planos-aula.dto';
import { PrismaService } from 'prisma/prisma.service';
import { UpdatePlanosAulaDto } from './dto/update-planos-aula.dto';

@Injectable()
export class PlanosAulaService {
  private readonly logger = new Logger(PlanosAulaService.name);

  constructor(private prisma: PrismaService) {}

  async create(createPlanoAulaDto: CreatePlanoAulaDto) {
    this.logger.log('📝 Criando plano de aula...');

    // Verificar se o planejamento existe e está publicado
    const planejamento = await this.prisma.planejamento.findUnique({
      where: { id: createPlanoAulaDto.planejamentoId },
    });

    if (!planejamento) {
      throw new NotFoundException('Planejamento não encontrado');
    }

    if (planejamento.status !== StatusPlanejamento.publicado &&
        planejamento.status !== StatusPlanejamento.aprovado) {
      throw new BadRequestException('Planejamento precisa estar publicado para criar planos de aula');
    }

    const planoAula = await this.prisma.planoAula.create({
      data: {
        planejamentoId: createPlanoAulaDto.planejamentoId,
        titulo: createPlanoAulaDto.titulo,
        objetivo: createPlanoAulaDto.objetivo,
        duracao: createPlanoAulaDto.duracao,
        materiais: createPlanoAulaDto.materiais,
        desenvolvimento: createPlanoAulaDto.desenvolvimento,
        avaliacao: createPlanoAulaDto.avaliacao,
        data: new Date(createPlanoAulaDto.data),
        observacao: createPlanoAulaDto.observacao,
        professorId: planejamento.professorId,
      },
      include: {
        planejamento: {
          include: {
            turma: true,
            disciplina: true,
            professor: true,
          },
        },
      },
    });

    this.logger.log(`✅ Plano de aula criado: ${planoAula.id}`);
    return planoAula;
  }

  async findAll() {
    this.logger.log('📋 Listando todos os planos de aula...');

    return this.prisma.planoAula.findMany({
      include: {
        planejamento: {
          include: {
            turma: {
              select: {
                id: true,
                nome: true,
              },
            },
            disciplina: true,
          },
        },
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
      orderBy: { data: 'desc' },
    });
  }

  async findOne(id: number) {
    this.logger.log(`🔍 Buscando plano de aula ${id}...`);

    const planoAula = await this.prisma.planoAula.findUnique({
      where: { id },
      include: {
        planejamento: {
          include: {
            turma: true,
            disciplina: true,
            professor: true,
          },
        },
        professor: {
          select: {
            id: true,
            nome: true,
            apelido: true,
          },
        },
      },
    });

    if (!planoAula) {
      throw new NotFoundException('Plano de aula não encontrado');
    }

    return planoAula;
  }

  async update(id: number, updatePlanoAulaDto: UpdatePlanosAulaDto) {
    this.logger.log(`🔄 Atualizando plano de aula ${id}...`);

    const planoAula = await this.prisma.planoAula.findUnique({
      where: { id },
    });

    if (!planoAula) {
      throw new NotFoundException('Plano de aula não encontrado');
    }

    const data: any = { ...updatePlanoAulaDto };

    if (updatePlanoAulaDto.data) {
      data.data = new Date(updatePlanoAulaDto.data);
    }

    const updated = await this.prisma.planoAula.update({
      where: { id },
      data,
      include: {
        planejamento: {
          include: {
            turma: true,
            disciplina: true,
          },
        },
        professor: true,
      },
    });

    this.logger.log(`✅ Plano de aula ${id} atualizado`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo plano de aula ${id}...`);

    const planoAula = await this.prisma.planoAula.findUnique({
      where: { id },
    });

    if (!planoAula) {
      throw new NotFoundException('Plano de aula não encontrado');
    }

    await this.prisma.planoAula.delete({
      where: { id },
    });

    this.logger.log(`✅ Plano de aula ${id} removido`);
    return { message: 'Plano de aula removido com sucesso' };
  }

  async getPlanosByPlanejamento(planejamentoId: number) {
    this.logger.log(`📋 Buscando planos de aula do planejamento ${planejamentoId}...`);

    return this.prisma.planoAula.findMany({
      where: { planejamentoId },
      orderBy: { data: 'asc' },
    });
  }
}