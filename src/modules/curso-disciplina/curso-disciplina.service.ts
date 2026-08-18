import { Injectable, ConflictException, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateCursoDisciplinaDto } from './dto/create-curso-disciplina.dto';
import { UpdateCursoDisciplinaDto } from './dto/update-curso-disciplina.dto';
import { FilterCursoDisciplinaDto } from './dto/FilterCursoDisciplinaDto';

@Injectable()
export class CursoDisciplinaService {
  private readonly logger = new Logger(CursoDisciplinaService.name);

  constructor(private prisma: PrismaService) { }

  async create(createDto: CreateCursoDisciplinaDto) {
    this.logger.log('📝 Criando relação curso-disciplina...');

    const curso = await this.prisma.curso.findUnique({
      where: { id: createDto.cursoId },
    });
    if (!curso) {
      throw new NotFoundException(`Curso com ID ${createDto.cursoId} não encontrado`);
    }

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id: createDto.disciplinaId },
    });
    if (!disciplina) {
      throw new NotFoundException(`Disciplina com ID ${createDto.disciplinaId} não encontrada`);
    }

    // Verificar se já existe essa relação (curso + disciplina + semestre)
    const existing = await this.prisma.cursoDisciplina.findUnique({
      where: {
        cursoId_disciplinaId_semestre: {
          cursoId: createDto.cursoId,
          disciplinaId: createDto.disciplinaId,
          semestre: createDto.semestre!,
        },
      },
    });

    if (existing) {
      throw new ConflictException(
        `Esta disciplina já está associada a este curso no semestre ${createDto.semestre ?? 'sem definição'}`
      );
    }

    return this.prisma.cursoDisciplina.create({
      data: {
        cursoId: createDto.cursoId,
        disciplinaId: createDto.disciplinaId,
        semestre: createDto.semestre,
        cargaHoraria: createDto.cargaHoraria,
        tipo: createDto.tipo,
        ordem: createDto.ordem,
      },
      include: {
        curso: true,
        disciplina: true,
      },
    });
  }

  async findAll(filterDto: FilterCursoDisciplinaDto) {
    this.logger.log('📋 Listando relações curso-disciplina...');

    const {
      cursoId,
      disciplinaId,
      semestre,
      tipo,
      page = 1,
      limit = 10,
      sortBy = 'semestre',
      order = 'asc',
    } = filterDto;

    const where: any = {};
    if (cursoId) where.cursoId = cursoId;
    if (disciplinaId) where.disciplinaId = disciplinaId;
    if (semestre !== undefined) where.semestre = semestre;
    if (tipo) where.tipo = tipo;

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.cursoDisciplina.findMany({
        where,
        include: {
          curso: {
            select: { id: true, nome: true, codigo: true },
          },
          disciplina: {
            select: { id: true, nome: true, codigo: true, cargaHoraria: true },
          },
        },
        skip,
        take: Number(limit),
        orderBy: { [sortBy]: order },
      }),
      this.prisma.cursoDisciplina.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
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
    this.logger.log(`🔍 Buscando relação ${id}...`);

    const item = await this.prisma.cursoDisciplina.findUnique({
      where: { id },
      include: {
        curso: true,
        disciplina: true,
      },
    });

    if (!item) {
      throw new NotFoundException('Relação curso-disciplina não encontrada');
    }

    return item;
  }

  async update(id: number, updateDto: UpdateCursoDisciplinaDto) {
    this.logger.log(`🔄 Atualizando relação ${id}...`);

    const existing = await this.prisma.cursoDisciplina.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Relação curso-disciplina não encontrada');
    }

    if (updateDto.cursoId) {
      const curso = await this.prisma.curso.findUnique({
        where: { id: updateDto.cursoId },
      });
      if (!curso) {
        throw new NotFoundException(`Curso com ID ${updateDto.cursoId} não encontrado`);
      }
    }

    if (updateDto.disciplinaId) {
      const disciplina = await this.prisma.disciplina.findUnique({
        where: { id: updateDto.disciplinaId },
      });
      if (!disciplina) {
        throw new NotFoundException(`Disciplina com ID ${updateDto.disciplinaId} não encontrada`);
      }
    }

    const newCursoId = updateDto.cursoId ?? existing.cursoId;
    const newDisciplinaId = updateDto.disciplinaId ?? existing.disciplinaId;
    const newSemestre = updateDto.semestre ?? existing.semestre;

    if (
      newCursoId !== existing.cursoId ||
      newDisciplinaId !== existing.disciplinaId ||
      newSemestre !== existing.semestre
    ) {
      const conflict = await this.prisma.cursoDisciplina.findUnique({
        where: {
          cursoId_disciplinaId_semestre: {
            cursoId: newCursoId,
            disciplinaId: newDisciplinaId,
            semestre: newSemestre!,
          },
        },
      });
      if (conflict && conflict.id !== id) {
        throw new ConflictException(
          `Esta disciplina já está associada a este curso no semestre ${newSemestre ?? 'sem definição'}`
        );
      }
    }

    return this.prisma.cursoDisciplina.update({
      where: { id },
      data: {
        cursoId: updateDto.cursoId,
        disciplinaId: updateDto.disciplinaId,
        semestre: updateDto.semestre,
        cargaHoraria: updateDto.cargaHoraria,
        tipo: updateDto.tipo,
        ordem: updateDto.ordem,
      },
      include: {
        curso: true,
        disciplina: true,
      },
    });
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo relação ${id}...`);

    const item = await this.prisma.cursoDisciplina.findUnique({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException('Relação curso-disciplina não encontrada');
    }

    await this.prisma.cursoDisciplina.delete({ where: { id } });
    return { message: 'Relação removida com sucesso' };
  }

  // ============ MÉTODOS AUXILIARES ============

  async findByCurso(cursoId: number) {
    this.logger.log(`🔍 Buscando disciplinas do curso ${cursoId}...`);

    const items = await this.prisma.cursoDisciplina.findMany({
      where: { cursoId },
      include: {
        disciplina: true,
      },
      orderBy: [
        { semestre: 'asc' },
        { ordem: 'asc' },
        { disciplina: { nome: 'asc' } },
      ],
    });

    return items;
  }

  async findByDisciplina(disciplinaId: number) {
    this.logger.log(`🔍 Buscando cursos que têm a disciplina ${disciplinaId}...`);

    const items = await this.prisma.cursoDisciplina.findMany({
      where: { disciplinaId },
      include: {
        curso: true,
      },
      orderBy: { curso: { nome: 'asc' } },
    });

    return items;
  }

  async getGradeCurricular(cursoId: number) {
    this.logger.log(`📊 Obtendo grade curricular completa do curso ${cursoId}...`);

    const items = await this.prisma.cursoDisciplina.findMany({
      where: { cursoId },
      include: {
        disciplina: true,
      },
      orderBy: [
        { semestre: 'asc' },
        { ordem: 'asc' },
        { disciplina: { nome: 'asc' } },
      ],
    });

    // Agrupar por semestre
    const grade = items.reduce((acc, item) => {
      const semestre = item.semestre ?? 0;
      if (!acc[semestre]) acc[semestre] = [];
      acc[semestre].push(item);
      return acc;
    }, {} as Record<number, typeof items>);

    return grade;
  }
}