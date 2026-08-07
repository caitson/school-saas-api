/*
  Warnings:

  - You are about to drop the column `numeroInscricao` on the `alunos` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `usuarios` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TipoComunicado" AS ENUM ('convite', 'aviso', 'informativo', 'emergencia', 'lembrete', 'comunicado');

-- CreateEnum
CREATE TYPE "StatusComunicado" AS ENUM ('rascunho', 'enviado', 'entregue', 'lido', 'arquivado');

-- DropIndex
DROP INDEX "alunos_numeroInscricao_idx";

-- DropIndex
DROP INDEX "alunos_numeroInscricao_key";

-- AlterTable
ALTER TABLE "alunos" DROP COLUMN "numeroInscricao";

-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "comunicados" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "tipo" "TipoComunicado" NOT NULL,
    "remetenteId" INTEGER NOT NULL,
    "destinatario" TEXT NOT NULL,
    "destinatarioNome" TEXT,
    "mensagem" TEXT NOT NULL,
    "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "StatusComunicado" NOT NULL DEFAULT 'rascunho',
    "enviado" BOOLEAN NOT NULL DEFAULT false,
    "dataEnvio" TIMESTAMP(3),
    "dataLeitura" TIMESTAMP(3),
    "lidoPor" INTEGER,
    "observacao" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "comunicados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comunicados_anexos" (
    "id" SERIAL NOT NULL,
    "comunicadoId" INTEGER NOT NULL,
    "nome" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "tamanho" INTEGER,
    "tipo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "comunicados_anexos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comunicados_respostas" (
    "id" SERIAL NOT NULL,
    "comunicadoId" INTEGER NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "mensagem" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "comunicados_respostas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comunicados_visualizacoes" (
    "id" SERIAL NOT NULL,
    "comunicadoId" INTEGER NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "visualizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "comunicados_visualizacoes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "comunicados_remetenteId_idx" ON "comunicados"("remetenteId");

-- CreateIndex
CREATE INDEX "comunicados_status_idx" ON "comunicados"("status");

-- CreateIndex
CREATE INDEX "comunicados_data_idx" ON "comunicados"("data");

-- CreateIndex
CREATE UNIQUE INDEX "comunicados_visualizacoes_comunicadoId_usuarioId_key" ON "comunicados_visualizacoes"("comunicadoId", "usuarioId");

-- AddForeignKey
ALTER TABLE "comunicados" ADD CONSTRAINT "comunicados_remetenteId_fkey" FOREIGN KEY ("remetenteId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comunicados_anexos" ADD CONSTRAINT "comunicados_anexos_comunicadoId_fkey" FOREIGN KEY ("comunicadoId") REFERENCES "comunicados"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comunicados_respostas" ADD CONSTRAINT "comunicados_respostas_comunicadoId_fkey" FOREIGN KEY ("comunicadoId") REFERENCES "comunicados"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comunicados_respostas" ADD CONSTRAINT "comunicados_respostas_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comunicados_visualizacoes" ADD CONSTRAINT "comunicados_visualizacoes_comunicadoId_fkey" FOREIGN KEY ("comunicadoId") REFERENCES "comunicados"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comunicados_visualizacoes" ADD CONSTRAINT "comunicados_visualizacoes_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
