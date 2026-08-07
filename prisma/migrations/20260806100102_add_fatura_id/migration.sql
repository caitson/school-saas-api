/*
  Warnings:

  - You are about to drop the column `dataMatricula` on the `matriculas` table. All the data in the column will be lost.
  - You are about to drop the column `dataRenovacao` on the `matriculas` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "StatusFatura" AS ENUM ('pendente', 'parcial', 'pago', 'vencido', 'cancelado');

-- CreateEnum
CREATE TYPE "TipoDesconto" AS ENUM ('percentual', 'fixo');

-- AlterTable
ALTER TABLE "matriculas" DROP COLUMN "dataMatricula",
DROP COLUMN "dataRenovacao";

-- AlterTable
ALTER TABLE "transacoes" ADD COLUMN     "faturaId" INTEGER,
ADD COLUMN     "matriculaId" INTEGER;

-- CreateTable
CREATE TABLE "faturas" (
    "id" SERIAL NOT NULL,
    "matriculaId" INTEGER NOT NULL,
    "competencia" TIMESTAMP(3) NOT NULL,
    "vencimento" TIMESTAMP(3) NOT NULL,
    "valorOriginal" DECIMAL(10,2) NOT NULL,
    "descontoTipo" "TipoDesconto",
    "descontoValor" DECIMAL(10,2),
    "valorFinal" DECIMAL(10,2) NOT NULL,
    "valorPago" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "status" "StatusFatura" NOT NULL DEFAULT 'pendente',
    "observacao" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "faturas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "itens_matricula" (
    "id" SERIAL NOT NULL,
    "matriculaId" INTEGER NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "valor" DECIMAL(10,2) NOT NULL,
    "quantidade" INTEGER NOT NULL DEFAULT 1,
    "valorTotal" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "itens_matricula_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "faturas_matriculaId_idx" ON "faturas"("matriculaId");

-- CreateIndex
CREATE INDEX "faturas_status_idx" ON "faturas"("status");

-- CreateIndex
CREATE INDEX "faturas_vencimento_idx" ON "faturas"("vencimento");

-- AddForeignKey
ALTER TABLE "transacoes" ADD CONSTRAINT "transacoes_faturaId_fkey" FOREIGN KEY ("faturaId") REFERENCES "faturas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transacoes" ADD CONSTRAINT "transacoes_matriculaId_fkey" FOREIGN KEY ("matriculaId") REFERENCES "matriculas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faturas" ADD CONSTRAINT "faturas_matriculaId_fkey" FOREIGN KEY ("matriculaId") REFERENCES "matriculas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "itens_matricula" ADD CONSTRAINT "itens_matricula_matriculaId_fkey" FOREIGN KEY ("matriculaId") REFERENCES "matriculas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
