import { Injectable, ConflictException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class AlunosService {
  private readonly logger = new Logger(AlunosService.name);

  constructor(private prisma: PrismaService) { }

  async create(createAlunoDto: CreateAlunoDto) {
    this.logger.log('📝 Criando novo aluno...');

    const existingUser = await this.prisma.aluno.findUnique({
      where: { email: createAlunoDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    // const senhaPadrao = createAlunoDto.dataNascimento.replace(/-/g, '');
    // const hashedPassword = await bcrypt.hash(senhaPadrao, 10);

    const aluno = await this.prisma.aluno.create({
      data: {
        nome: createAlunoDto.nome,
        apelido: createAlunoDto.apelido,
        dataNascimento: createAlunoDto.dataNascimento,
        genero: createAlunoDto.genero,
        numeroInscricao: `INSCR-${Date.now()}`,
        email: createAlunoDto.email || '',
        telefone: createAlunoDto.telefone || '',
        endereco: createAlunoDto.endereco || '',
        nomePai: createAlunoDto.nomePai || '',
        nomeMae: createAlunoDto.nomeMae || '',
        telefoneResponsavel: createAlunoDto.telefoneResponsavel || '',
        responsavel: createAlunoDto.responsavel || '',
        observacao: createAlunoDto.observacao,
        ativo: createAlunoDto.ativo ?? true,
        dataInscricao: new Date(),
      },
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        ativo: true,
        dataInscricao: true,
      },
    });

    // TODO: Criar registro de Aluno com dados específicos
    // (será implementado quando tiver a tabela Aluno)

    this.logger.log(`✅ Aluno criado: ${aluno.id}`);
    return aluno;
  }

  async findAll() {
    this.logger.log('📋 Listando todos os alunos...');

    return this.prisma.aluno.findMany({
      select: {
        id: true,
        nome: true,
        apelido: true,
        dataNascimento: true,
        genero: true,
        telefone: true,
        endereco: true,
        email: true,
        nomePai: true,
        nomeMae: true,
        telefoneResponsavel: true,
        responsavel: true,
        ativo: true,
        dataInscricao: true,
        observacao: true,
        // turma: {
        //   select: {
        //     id: true,
        //     nome: true,
        //     ano: true,
        //     turno: true,
        //   },
        // },
        matriculas: {
          where: {
            ativo: true,
            statusMatricula: 'ativa',
          },
          select: {
            id: true,
            anoLetivo: true,
            statusMatricula: true,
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
    this.logger.log(`🔍 Buscando aluno ${id}...`);

    const aluno = await this.prisma.usuario.findUnique({
      where: {
        id,
        role: UserRole.aluno,
      },
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        avatar: true,
        ativo: true,
        dataCadastro: true,
        turma: {
          select: {
            id: true,
            nome: true,
            ano: true,
            turno: true,
          },
        },
        matriculas: {
          select: {
            id: true,
            anoLetivo: true,
            statusMatricula: true,
            valorMensalidade: true,
            dataMatricula: true,
            turma: {
              select: {
                id: true,
                nome: true,
                ano: true,
              },
            },
          },
          orderBy: {
            anoLetivo: 'desc',
          },
        },
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    return aluno;
  }

  async update(id: number, updateAlunoDto: UpdateAlunoDto) {
    this.logger.log(`🔄 Atualizando aluno ${id}...`);

    const aluno = await this.prisma.aluno.findUnique({
      where: { id },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    // const email = await this.prisma.aluno.findUnique({
    //   where: { email: updateAlunoDto.email },
    // });

    // if (email) {
    //   throw new BadRequestException('Email ja cadastrado no systema!');
    // }


    const data: any = {};

    if (updateAlunoDto.nome) data.nome = updateAlunoDto.nome;
    if (updateAlunoDto.apelido) data.apelido = updateAlunoDto.apelido;
    if (updateAlunoDto.dataNascimento) data.dataNascimento = updateAlunoDto.dataNascimento;
    if (updateAlunoDto.genero) data.genero = updateAlunoDto.genero;
    if (updateAlunoDto.telefone) data.telefone = updateAlunoDto.telefone;
    if (updateAlunoDto.endereco) data.endereco = updateAlunoDto.endereco;
    if (updateAlunoDto.nomePai) data.nomePai = updateAlunoDto.nomePai;
    if (updateAlunoDto.nomeMae) data.nomeMae = updateAlunoDto.nomeMae;
    if (updateAlunoDto.telefoneResponsavel) data.telefoneResponsavel = updateAlunoDto.telefoneResponsavel;
    if (updateAlunoDto.responsavel) data.responsavel = updateAlunoDto.responsavel;
    if (updateAlunoDto.email) data.email = updateAlunoDto.email;
    if (updateAlunoDto.ativo !== undefined) data.ativo = updateAlunoDto.ativo;
    if (updateAlunoDto.observacao) data.observacao = updateAlunoDto.observacao;


    // TODO: Atualizar dados específicos do aluno

    const updated = await this.prisma.aluno.update({
      where: { id },
      data,
      select: {
        id: true,
        nome: true,
        apelido: true,
        email: true,
        ativo: true,
        dataInscricao: true,
      },
    });

    this.logger.log(`✅ Aluno ${id} atualizado`);
    return updated;
  }

  async remove(id: number) {
    this.logger.log(`🗑️ Removendo aluno ${id}...`);

    const aluno = await this.prisma.usuario.findUnique({
      where: { id, role: UserRole.aluno },
      include: {
        matriculas: {
          where: {
            statusMatricula: 'ativa',
          },
        },
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    // Verificar se tem matrículas ativas
    if (aluno.matriculas.length > 0) {
      throw new BadRequestException('Aluno possui matrículas ativas. Não pode ser removido.');
    }

    await this.prisma.usuario.delete({
      where: { id },
    });

    this.logger.log(`✅ Aluno ${id} removido`);
    return { message: 'Aluno removido com sucesso' };
  }

  async changeStatus(id: number, ativo: boolean) {
    this.logger.log(`🔄 Alterando status do aluno ${id} para ${ativo}...`);

    const aluno = await this.prisma.usuario.findUnique({
      where: { id, role: UserRole.aluno },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data: { ativo },
      select: {
        id: true,
        nome: true,
        email: true,
        ativo: true,
      },
    });

    this.logger.log(`✅ Status do aluno ${id} alterado`);
    return updated;
  }
}