/*
  Warnings:

  - You are about to drop the column `turmaId` on the `planejamentos` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[cursoId,disciplinaId,professorId,bimestre,anoLetivo]` on the table `planejamentos` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `cursoId` to the `planejamentos` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "planejamentos" DROP CONSTRAINT "planejamentos_turmaId_fkey";

-- DropIndex
DROP INDEX "planejamentos_turmaId_disciplinaId_professorId_bimestre_ano_key";

-- DropIndex
DROP INDEX "planejamentos_turmaId_idx";

-- AlterTable
ALTER TABLE "planejamentos" DROP COLUMN "turmaId",
ADD COLUMN     "cursoId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "_PlanejamentoToTurma" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PlanejamentoToTurma_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_PlanejamentoToTurma_B_index" ON "_PlanejamentoToTurma"("B");

-- CreateIndex
CREATE INDEX "planejamentos_cursoId_idx" ON "planejamentos"("cursoId");

-- CreateIndex
CREATE UNIQUE INDEX "planejamentos_cursoId_disciplinaId_professorId_bimestre_ano_key" ON "planejamentos"("cursoId", "disciplinaId", "professorId", "bimestre", "anoLetivo");

-- AddForeignKey
ALTER TABLE "planejamentos" ADD CONSTRAINT "planejamentos_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PlanejamentoToTurma" ADD CONSTRAINT "_PlanejamentoToTurma_A_fkey" FOREIGN KEY ("A") REFERENCES "planejamentos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PlanejamentoToTurma" ADD CONSTRAINT "_PlanejamentoToTurma_B_fkey" FOREIGN KEY ("B") REFERENCES "turmas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
