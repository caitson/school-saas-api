import { Injectable, ConflictException, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateNiveislEnsinoDto } from './dto/create-niveis-ensino.dto';
import { UpdateNiveisEnsinoDto } from './dto/update-niveis-ensino.dto';
import { CreatePrecoMensalidadeDto } from './dto/create-preco-mensalidade.dto';
import { FilterPrecoMensalidadeDto } from './dto/filter-preco-mensalidade.dto';
import { UpdatePrecoMensalidadeDto } from './dto/update-preco-mensalidade.dto';

@Injectable()
export class NiveisEnsinoService {
  private readonly logger = new Logger(NiveisEnsinoService.name);

  constructor(private prisma: PrismaService) {}

  async createNivel(createNivelDto: CreateNiveislEnsinoDto) {
    this.logger.log('📝 Criando nível de ensino...');

    const existing = await this.prisma.nivelEnsino.findUnique({
      where: { codigo: createNivelDto.codigo },
    });
    if (existing) {
      throw new ConflictException('Já existe um nível com este código');
    }

    return this.prisma.nivelEnsino.create({
      data: {
        nome: createNivelDto.nome,
        codigo: createNivelDto.codigo,
        descricao: createNivelDto.descricao,
        ativo: createNivelDto.ativo ?? true,
      },
    });
  }

  async findAllNiveis() {
    this.logger.log('📋 Listando níveis de ensino...');

    return this.prisma.nivelEnsino.findMany({
      // where: { ativo: true },
      include: {
        turmas: {
          select: {
            id: true,
            nome: true,
            codigo: true,
          },
        },
        precos: {
          where: { ativo: true },
          orderBy: { anoLetivo: 'desc' },
        },
      },
      orderBy: { nome: 'asc' },
    });
  }

  async findOneNivel(id: number) {
    this.logger.log(`🔍 Buscando nível ${id}...`);

    const nivel = await this.prisma.nivelEnsino.findUnique({
      where: { id },
      include: {
        turmas: true,
        precos: {
          orderBy: { anoLetivo: 'desc' },
        },
      },
    });

    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    return nivel;
  }

  async updateNivel(id: number, updateNivelDto: UpdateNiveisEnsinoDto) {
    this.logger.log(`🔄 Atualizando nível ${id}...`);

    const nivel = await this.prisma.nivelEnsino.findUnique({ where: { id } });
    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');

    if (updateNivelDto.codigo && updateNivelDto.codigo !== nivel.codigo) {
      const existing = await this.prisma.nivelEnsino.findUnique({
        where: { codigo: updateNivelDto.codigo },
      });
      if (existing) throw new ConflictException('Código já em uso');
    }

    return this.prisma.nivelEnsino.update({
      where: { id },
      data: updateNivelDto,
    });
  }

  async removeNivel(id: number) {
    this.logger.log(`🗑️ Removendo nível ${id}...`);

    const nivel = await this.prisma.nivelEnsino.findUnique({
      where: { id },
      include: {
        turmas: { where: { ativo: true } },
      },
    });

    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');
    if (nivel.turmas.length > 0) {
      throw new ConflictException('Nível possui turmas ativas. Não pode ser removido.');
    }

    await this.prisma.nivelEnsino.delete({ where: { id } });
    return { message: 'Nível removido com sucesso' };
  }

  // ============ PREÇOS DE MENSALIDADE ============

  async createPreco(createPrecoDto: CreatePrecoMensalidadeDto) {
    this.logger.log('📝 Criando preço de mensalidade...');

    const nivel = await this.prisma.nivelEnsino.findUnique({
      where: { id: createPrecoDto.nivelEnsinoId },
    });
    if (!nivel) throw new NotFoundException('Nível de ensino não encontrado');

    const existing = await this.prisma.precoMensalidade.findUnique({
      where: {
        nivelEnsinoId_anoLetivo: {
          nivelEnsinoId: createPrecoDto.nivelEnsinoId,
          anoLetivo: createPrecoDto.anoLetivo,
        },
      },
    });

    if (existing) {
      throw new ConflictException('Já existe um preço para este nível e ano');
    }

    return this.prisma.precoMensalidade.create({
      data: {
        nivelEnsinoId: createPrecoDto.nivelEnsinoId,
        anoLetivo: createPrecoDto.anoLetivo,
        valorMatricula: createPrecoDto.valorMatricula,
        valorMensalidade: createPrecoDto.valorMensalidade,
        descricao: createPrecoDto.descricao,
        ativo: createPrecoDto.ativo ?? true,
      },
      include: { nivelEnsino: true },
    });
  }

  async findAllPrecos(filterDto: FilterPrecoMensalidadeDto) {
    this.logger.log('📋 Listando preços com paginação...');

    const { nivelEnsinoId, anoLetivo, ativo, page = 1, limit = 10, sortBy = 'anoLetivo', order = 'desc' } = filterDto;

    const where: any = {};
    if (nivelEnsinoId) where.nivelEnsinoId = nivelEnsinoId;
    if (anoLetivo) where.anoLetivo = anoLetivo;
    if (ativo !== undefined) where.ativo = ativo;

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.precoMensalidade.findMany({
        where,
        include: {
          nivelEnsino: {
            select: {
              id: true,
              nome: true,
              codigo: true,
            },
          },
        },
        skip,
        take: Number(limit),
        orderBy: { [sortBy]: order },
      }),
      this.prisma.precoMensalidade.count({ where }),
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

  async findOnePreco(id: number) {
    this.logger.log(`🔍 Buscando preço ${id}...`);

    const preco = await this.prisma.precoMensalidade.findUnique({
      where: { id },
      include: { nivelEnsino: true },
    });

    if (!preco) throw new NotFoundException('Preço não encontrado');
    return preco;
  }

  async findPrecoByNivelAndAno(nivelEnsinoId: number, anoLetivo: number) {
    this.logger.log(`🔍 Buscando preço para nível ${nivelEnsinoId} e ano ${anoLetivo}...`);

    const preco = await this.prisma.precoMensalidade.findFirst({
      where: {
        nivelEnsinoId,
        anoLetivo,
        ativo: true,
      },
      include: { nivelEnsino: true },
    });

    if (!preco) {
      throw new NotFoundException(
        `Preço não encontrado para este nível no ano ${anoLetivo}`
      );
    }

    return preco;
  }

  async updatePreco(id: number, updatePrecoDto: UpdatePrecoMensalidadeDto) {
    this.logger.log(`🔄 Atualizando preço ${id}...`);

    const preco = await this.prisma.precoMensalidade.findUnique({ where: { id } });
    if (!preco) throw new NotFoundException('Preço não encontrado');

    return this.prisma.precoMensalidade.update({
      where: { id },
      data: updatePrecoDto,
      include: { nivelEnsino: true },
    });
  }

  async removePreco(id: number) {
    this.logger.log(`🗑️ Removendo preço ${id}...`);

    const preco = await this.prisma.precoMensalidade.findUnique({ where: { id } });
    if (!preco) throw new NotFoundException('Preço não encontrado');

    await this.prisma.precoMensalidade.delete({ where: { id } });
    return { message: 'Preço removido com sucesso' };
  }

  // ============ MÉTODO PARA MATRÍCULA (buscar valor automaticamente) ============

  async getValorMensalidade(turmaId: number, anoLetivo: number): Promise<number> {
    const turma = await this.prisma.turma.findUnique({
      where: { id: turmaId },
      include: { nivelEnsino: true },
    });

    if (!turma) throw new NotFoundException('Turma não encontrada');
    if (!turma.nivelEnsino) {
      throw new NotFoundException('Nível de ensino não definido para esta turma');
    }

    const preco = await this.prisma.precoMensalidade.findFirst({
      where: {
        nivelEnsinoId: turma.nivelEnsinoId,
        anoLetivo,
        ativo: true,
      },
    });

    if (!preco) {
      throw new NotFoundException(
        `Preço não definido para ${turma.nivelEnsino.nome} no ano ${anoLetivo}`
      );
    }

    return Number(preco.valorMensalidade);
  }
}