/*
  Warnings:

  - You are about to drop the column `turmaId` on the `matriculas` table. All the data in the column will be lost.
  - You are about to drop the `_CursoToMatricula` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[alunoId,cursoId,anoLetivo]` on the table `matriculas` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `cursoId` to the `matriculas` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_CursoToMatricula" DROP CONSTRAINT "_CursoToMatricula_A_fkey";

-- DropForeignKey
ALTER TABLE "_CursoToMatricula" DROP CONSTRAINT "_CursoToMatricula_B_fkey";

-- DropForeignKey
ALTER TABLE "matriculas" DROP CONSTRAINT "matriculas_turmaId_fkey";

-- DropIndex
DROP INDEX "matriculas_alunoId_turmaId_anoLetivo_key";

-- DropIndex
DROP INDEX "matriculas_turmaId_idx";

-- AlterTable
ALTER TABLE "matriculas" DROP COLUMN "turmaId",
ADD COLUMN     "cursoId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_CursoToMatricula";

-- CreateIndex
CREATE INDEX "matriculas_cursoId_idx" ON "matriculas"("cursoId");

-- CreateIndex
CREATE UNIQUE INDEX "matriculas_alunoId_cursoId_anoLetivo_key" ON "matriculas"("alunoId", "cursoId", "anoLetivo");

-- AddForeignKey
ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
