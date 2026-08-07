-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('admin', 'professor', 'aluno', 'secretaria', 'rh', 'financeiro');

-- CreateEnum
CREATE TYPE "Turno" AS ENUM ('manha', 'tarde', 'noite');

-- CreateEnum
CREATE TYPE "Genero" AS ENUM ('M', 'F');

-- CreateEnum
CREATE TYPE "StatusInscricao" AS ENUM ('ativa', 'inativa', 'bloqueada');

-- CreateEnum
CREATE TYPE "StatusMatricula" AS ENUM ('pendente', 'ativa', 'cancelada', 'trancada', 'concluida');

-- CreateEnum
CREATE TYPE "StatusPlanejamento" AS ENUM ('rascunho', 'publicado', 'revisao', 'aprovado', 'concluido');

-- CreateEnum
CREATE TYPE "StatusFalta" AS ENUM ('registrada', 'justificada', 'abonada');

-- CreateTable
CREATE TABLE "usuarios" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "apelido" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "dataCadastro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "avatar" TEXT,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "alunos" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER,
    "nome" TEXT NOT NULL,
    "apelido" TEXT NOT NULL,
    "dataNascimento" TIMESTAMP(3) NOT NULL,
    "genero" "Genero" NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "nomePai" TEXT,
    "nomeMae" TEXT,
    "telefoneResponsavel" TEXT,
    "responsavel" TEXT,
    "dataInscricao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "numeroInscricao" TEXT NOT NULL,
    "statusInscricao" "StatusInscricao" NOT NULL DEFAULT 'ativa',
    "observacao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "alunos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "turmas" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "ano" INTEGER NOT NULL,
    "turno" "Turno" NOT NULL,
    "capacidade" INTEGER NOT NULL DEFAULT 30,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "dataCriacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "turmas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "matriculas" (
    "id" SERIAL NOT NULL,
    "alunoId" INTEGER NOT NULL,
    "turmaId" INTEGER NOT NULL,
    "anoLetivo" INTEGER NOT NULL,
    "dataMatricula" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dataRenovacao" TIMESTAMP(3),
    "statusMatricula" "StatusMatricula" NOT NULL DEFAULT 'pendente',
    "numeroMatricula" TEXT NOT NULL,
    "valorMensalidade" DECIMAL(10,2) NOT NULL,
    "desconto" DECIMAL(10,2),
    "formaPagamento" TEXT,
    "observacao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "matriculas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "disciplinas" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "descricao" TEXT,
    "cargaHoraria" INTEGER NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "dataCriacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "disciplinas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "planejamentos" (
    "id" SERIAL NOT NULL,
    "turmaId" INTEGER NOT NULL,
    "disciplinaId" INTEGER NOT NULL,
    "professorId" INTEGER NOT NULL,
    "bimestre" SMALLINT NOT NULL,
    "anoLetivo" INTEGER NOT NULL,
    "cargaHorariaSemanal" INTEGER NOT NULL,
    "objetivos" TEXT,
    "conteudos" TEXT[],
    "metodologia" TEXT,
    "recursos" TEXT[],
    "avaliacao" TEXT,
    "status" "StatusPlanejamento" NOT NULL DEFAULT 'rascunho',
    "dataInicio" TIMESTAMP(3),
    "dataFim" TIMESTAMP(3),
    "observacao" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "planejamentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "planos_aula" (
    "id" SERIAL NOT NULL,
    "planejamentoId" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "objetivo" TEXT NOT NULL,
    "duracao" INTEGER NOT NULL,
    "materiais" TEXT[],
    "desenvolvimento" TEXT NOT NULL,
    "avaliacao" TEXT,
    "data" TIMESTAMP(3) NOT NULL,
    "observacao" TEXT,
    "professorId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "planos_aula_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notas" (
    "id" SERIAL NOT NULL,
    "alunoId" INTEGER NOT NULL,
    "turmaId" INTEGER NOT NULL,
    "disciplinaId" INTEGER NOT NULL,
    "bimestre" SMALLINT NOT NULL,
    "valor" DECIMAL(5,2) NOT NULL,
    "peso" DECIMAL(5,2),
    "dataLancamento" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "professorId" INTEGER NOT NULL,
    "observacao" TEXT,

    CONSTRAINT "notas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "faltas" (
    "id" SERIAL NOT NULL,
    "alunoId" INTEGER NOT NULL,
    "turmaId" INTEGER NOT NULL,
    "disciplinaId" INTEGER NOT NULL,
    "professorId" INTEGER NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "justificada" BOOLEAN NOT NULL DEFAULT false,
    "justificativa" TEXT,
    "observacao" TEXT,
    "status" "StatusFalta" NOT NULL DEFAULT 'registrada',
    "dataRegistro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dataJustificativa" TIMESTAMP(3),

    CONSTRAINT "faltas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- CreateIndex
CREATE INDEX "usuarios_email_idx" ON "usuarios"("email");

-- CreateIndex
CREATE INDEX "usuarios_role_idx" ON "usuarios"("role");

-- CreateIndex
CREATE UNIQUE INDEX "alunos_usuarioId_key" ON "alunos"("usuarioId");

-- CreateIndex
CREATE UNIQUE INDEX "alunos_email_key" ON "alunos"("email");

-- CreateIndex
CREATE UNIQUE INDEX "alunos_numeroInscricao_key" ON "alunos"("numeroInscricao");

-- CreateIndex
CREATE INDEX "alunos_email_idx" ON "alunos"("email");

-- CreateIndex
CREATE INDEX "alunos_numeroInscricao_idx" ON "alunos"("numeroInscricao");

-- CreateIndex
CREATE UNIQUE INDEX "turmas_codigo_key" ON "turmas"("codigo");

-- CreateIndex
CREATE INDEX "turmas_ano_idx" ON "turmas"("ano");

-- CreateIndex
CREATE INDEX "turmas_codigo_idx" ON "turmas"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "matriculas_numeroMatricula_key" ON "matriculas"("numeroMatricula");

-- CreateIndex
CREATE INDEX "matriculas_alunoId_idx" ON "matriculas"("alunoId");

-- CreateIndex
CREATE INDEX "matriculas_turmaId_idx" ON "matriculas"("turmaId");

-- CreateIndex
CREATE UNIQUE INDEX "matriculas_alunoId_turmaId_anoLetivo_key" ON "matriculas"("alunoId", "turmaId", "anoLetivo");

-- CreateIndex
CREATE UNIQUE INDEX "disciplinas_codigo_key" ON "disciplinas"("codigo");

-- CreateIndex
CREATE INDEX "disciplinas_codigo_idx" ON "disciplinas"("codigo");

-- CreateIndex
CREATE INDEX "planejamentos_turmaId_idx" ON "planejamentos"("turmaId");

-- CreateIndex
CREATE INDEX "planejamentos_disciplinaId_idx" ON "planejamentos"("disciplinaId");

-- CreateIndex
CREATE INDEX "planejamentos_professorId_idx" ON "planejamentos"("professorId");

-- CreateIndex
CREATE UNIQUE INDEX "planejamentos_turmaId_disciplinaId_professorId_bimestre_ano_key" ON "planejamentos"("turmaId", "disciplinaId", "professorId", "bimestre", "anoLetivo");

-- CreateIndex
CREATE INDEX "planos_aula_planejamentoId_idx" ON "planos_aula"("planejamentoId");

-- CreateIndex
CREATE INDEX "notas_alunoId_idx" ON "notas"("alunoId");

-- CreateIndex
CREATE INDEX "notas_turmaId_idx" ON "notas"("turmaId");

-- CreateIndex
CREATE UNIQUE INDEX "notas_alunoId_turmaId_disciplinaId_bimestre_key" ON "notas"("alunoId", "turmaId", "disciplinaId", "bimestre");

-- CreateIndex
CREATE INDEX "faltas_alunoId_idx" ON "faltas"("alunoId");

-- CreateIndex
CREATE INDEX "faltas_turmaId_idx" ON "faltas"("turmaId");

-- CreateIndex
CREATE UNIQUE INDEX "faltas_alunoId_turmaId_disciplinaId_data_key" ON "faltas"("alunoId", "turmaId", "disciplinaId", "data");

-- AddForeignKey
ALTER TABLE "alunos" ADD CONSTRAINT "alunos_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "alunos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "turmas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "planejamentos" ADD CONSTRAINT "planejamentos_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "turmas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "planejamentos" ADD CONSTRAINT "planejamentos_disciplinaId_fkey" FOREIGN KEY ("disciplinaId") REFERENCES "disciplinas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "planejamentos" ADD CONSTRAINT "planejamentos_professorId_fkey" FOREIGN KEY ("professorId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "planos_aula" ADD CONSTRAINT "planos_aula_planejamentoId_fkey" FOREIGN KEY ("planejamentoId") REFERENCES "planejamentos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "planos_aula" ADD CONSTRAINT "planos_aula_professorId_fkey" FOREIGN KEY ("professorId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notas" ADD CONSTRAINT "notas_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "alunos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notas" ADD CONSTRAINT "notas_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "turmas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notas" ADD CONSTRAINT "notas_disciplinaId_fkey" FOREIGN KEY ("disciplinaId") REFERENCES "disciplinas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notas" ADD CONSTRAINT "notas_professorId_fkey" FOREIGN KEY ("professorId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faltas" ADD CONSTRAINT "faltas_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "alunos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faltas" ADD CONSTRAINT "faltas_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "turmas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faltas" ADD CONSTRAINT "faltas_disciplinaId_fkey" FOREIGN KEY ("disciplinaId") REFERENCES "disciplinas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faltas" ADD CONSTRAINT "faltas_professorId_fkey" FOREIGN KEY ("professorId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
