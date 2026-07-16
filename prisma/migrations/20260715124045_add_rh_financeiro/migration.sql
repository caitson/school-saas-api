-- CreateEnum
CREATE TYPE "CargoFuncionario" AS ENUM ('professor', 'coordenador', 'diretor', 'secretaria', 'inspetor', 'rh', 'auxiliar', 'cozinheiro', 'porteiro', 'motorista', 'limpeza', 'manutencao');

-- CreateEnum
CREATE TYPE "Departamento" AS ENUM ('pedagogia', 'matematica', 'linguas', 'ciencias', 'artes', 'educacao_fisica', 'secretaria', 'rh', 'financeiro', 'diretoria', 'manutencao', 'limpeza', 'cozinha');

-- CreateEnum
CREATE TYPE "TipoTransacao" AS ENUM ('receita', 'despesa');

-- CreateEnum
CREATE TYPE "StatusTransacao" AS ENUM ('pago', 'pendente', 'cancelado');

-- CreateEnum
CREATE TYPE "CategoriaTransacao" AS ENUM ('mensalidade', 'matricula', 'material', 'taxa_escolar', 'outras_receitas', 'salario', 'manutencao', 'limpeza', 'alimentacao', 'contas', 'material_didatico', 'outras_despesas');

-- CreateEnum
CREATE TYPE "FormaPagamento" AS ENUM ('dinheiro', 'recibo', 'cheque', 'transferencia', 'cartao');

-- CreateTable
CREATE TABLE "funcionarios" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT,
    "telefone" TEXT,
    "nif" TEXT,
    "dataNascimento" TIMESTAMP(3),
    "cargo" "CargoFuncionario" NOT NULL,
    "departamento" "Departamento" NOT NULL,
    "salario" DECIMAL(10,2),
    "dataAdmissao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dataDemissao" TIMESTAMP(3),
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "formacao" TEXT,
    "especialidade" TEXT,
    "observacao" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "usuarioId" INTEGER,

    CONSTRAINT "funcionarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transacoes" (
    "id" SERIAL NOT NULL,
    "tipo" "TipoTransacao" NOT NULL,
    "categoria" "CategoriaTransacao" NOT NULL,
    "descricao" TEXT NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "formaPagamento" "FormaPagamento" NOT NULL,
    "status" "StatusTransacao" NOT NULL DEFAULT 'pendente',
    "alunoId" INTEGER,
    "turmaId" INTEGER,
    "funcionarioId" INTEGER,
    "responsavel" TEXT,
    "observacao" TEXT,
    "comprovante" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "transacoes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "funcionarios_email_key" ON "funcionarios"("email");

-- CreateIndex
CREATE UNIQUE INDEX "funcionarios_nif_key" ON "funcionarios"("nif");

-- CreateIndex
CREATE UNIQUE INDEX "funcionarios_usuarioId_key" ON "funcionarios"("usuarioId");

-- CreateIndex
CREATE INDEX "funcionarios_cargo_idx" ON "funcionarios"("cargo");

-- CreateIndex
CREATE INDEX "funcionarios_departamento_idx" ON "funcionarios"("departamento");

-- CreateIndex
CREATE INDEX "funcionarios_ativo_idx" ON "funcionarios"("ativo");

-- CreateIndex
CREATE INDEX "transacoes_tipo_idx" ON "transacoes"("tipo");

-- CreateIndex
CREATE INDEX "transacoes_categoria_idx" ON "transacoes"("categoria");

-- CreateIndex
CREATE INDEX "transacoes_status_idx" ON "transacoes"("status");

-- CreateIndex
CREATE INDEX "transacoes_data_idx" ON "transacoes"("data");

-- CreateIndex
CREATE INDEX "transacoes_alunoId_idx" ON "transacoes"("alunoId");

-- CreateIndex
CREATE INDEX "transacoes_turmaId_idx" ON "transacoes"("turmaId");

-- AddForeignKey
ALTER TABLE "funcionarios" ADD CONSTRAINT "funcionarios_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transacoes" ADD CONSTRAINT "transacoes_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "alunos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transacoes" ADD CONSTRAINT "transacoes_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "turmas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transacoes" ADD CONSTRAINT "transacoes_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "funcionarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
