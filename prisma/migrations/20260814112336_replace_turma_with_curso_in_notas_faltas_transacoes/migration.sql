/*
  Warnings:

  - You are about to drop the column `turmaId` on the `faltas` table. All the data in the column will be lost.
  - You are about to drop the column `turmaId` on the `notas` table. All the data in the column will be lost.
  - You are about to drop the column `turmaId` on the `transacoes` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[alunoId,cursoId,disciplinaId,data]` on the table `faltas` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[alunoId,cursoId,disciplinaId,bimestre]` on the table `notas` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `cursoId` to the `faltas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cursoId` to the `notas` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "faltas" DROP CONSTRAINT "faltas_turmaId_fkey";

-- DropForeignKey
ALTER TABLE "notas" DROP CONSTRAINT "notas_turmaId_fkey";

-- DropForeignKey
ALTER TABLE "transacoes" DROP CONSTRAINT "transacoes_turmaId_fkey";

-- DropIndex
DROP INDEX "faltas_alunoId_turmaId_disciplinaId_data_key";

-- DropIndex
DROP INDEX "faltas_turmaId_idx";

-- DropIndex
DROP INDEX "notas_alunoId_turmaId_disciplinaId_bimestre_key";

-- DropIndex
DROP INDEX "notas_turmaId_idx";

-- DropIndex
DROP INDEX "transacoes_turmaId_idx";

-- AlterTable
ALTER TABLE "faltas" DROP COLUMN "turmaId",
ADD COLUMN     "cursoId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "notas" DROP COLUMN "turmaId",
ADD COLUMN     "cursoId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "transacoes" DROP COLUMN "turmaId",
ADD COLUMN     "cursoId" INTEGER;

-- CreateTable
CREATE TABLE "_NotaToTurma" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_NotaToTurma_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_FaltaToTurma" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_FaltaToTurma_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TransacaoToTurma" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_TransacaoToTurma_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_NotaToTurma_B_index" ON "_NotaToTurma"("B");

-- CreateIndex
CREATE INDEX "_FaltaToTurma_B_index" ON "_FaltaToTurma"("B");

-- CreateIndex
CREATE INDEX "_TransacaoToTurma_B_index" ON "_TransacaoToTurma"("B");

-- CreateIndex
CREATE INDEX "faltas_cursoId_idx" ON "faltas"("cursoId");

-- CreateIndex
CREATE UNIQUE INDEX "faltas_alunoId_cursoId_disciplinaId_data_key" ON "faltas"("alunoId", "cursoId", "disciplinaId", "data");

-- CreateIndex
CREATE INDEX "notas_cursoId_idx" ON "notas"("cursoId");

-- CreateIndex
CREATE UNIQUE INDEX "notas_alunoId_cursoId_disciplinaId_bimestre_key" ON "notas"("alunoId", "cursoId", "disciplinaId", "bimestre");

-- CreateIndex
CREATE INDEX "transacoes_cursoId_idx" ON "transacoes"("cursoId");

-- AddForeignKey
ALTER TABLE "notas" ADD CONSTRAINT "notas_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faltas" ADD CONSTRAINT "faltas_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transacoes" ADD CONSTRAINT "transacoes_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_NotaToTurma" ADD CONSTRAINT "_NotaToTurma_A_fkey" FOREIGN KEY ("A") REFERENCES "notas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_NotaToTurma" ADD CONSTRAINT "_NotaToTurma_B_fkey" FOREIGN KEY ("B") REFERENCES "turmas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FaltaToTurma" ADD CONSTRAINT "_FaltaToTurma_A_fkey" FOREIGN KEY ("A") REFERENCES "faltas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FaltaToTurma" ADD CONSTRAINT "_FaltaToTurma_B_fkey" FOREIGN KEY ("B") REFERENCES "turmas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TransacaoToTurma" ADD CONSTRAINT "_TransacaoToTurma_A_fkey" FOREIGN KEY ("A") REFERENCES "transacoes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TransacaoToTurma" ADD CONSTRAINT "_TransacaoToTurma_B_fkey" FOREIGN KEY ("B") REFERENCES "turmas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
