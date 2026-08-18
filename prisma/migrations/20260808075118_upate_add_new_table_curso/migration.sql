/*
  Warnings:

  - You are about to drop the column `nivelEnsinoId` on the `precos_mensalidades` table. All the data in the column will be lost.
  - You are about to drop the column `nivelEnsinoId` on the `turmas` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[cursoId,anoLetivo]` on the table `precos_mensalidades` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `cursoId` to the `precos_mensalidades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cursoId` to the `turmas` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "precos_mensalidades" DROP CONSTRAINT "precos_mensalidades_nivelEnsinoId_fkey";

-- DropForeignKey
ALTER TABLE "turmas" DROP CONSTRAINT "turmas_nivelEnsinoId_fkey";

-- DropIndex
DROP INDEX "precos_mensalidades_nivelEnsinoId_anoLetivo_key";

-- AlterTable
ALTER TABLE "precos_mensalidades" DROP COLUMN "nivelEnsinoId",
ADD COLUMN     "cursoId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "turmas" DROP COLUMN "nivelEnsinoId",
ADD COLUMN     "cursoId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "Curso" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "descricao" TEXT,
    "cargaHorariaTotal" INTEGER,
    "duracaoMeses" INTEGER,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "nivelEnsinoId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Curso_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CursoDisciplina" (
    "id" SERIAL NOT NULL,
    "cursoId" INTEGER NOT NULL,
    "disciplinaId" INTEGER NOT NULL,
    "semestre" INTEGER,
    "cargaHoraria" INTEGER NOT NULL,
    "tipo" TEXT,
    "ordem" INTEGER,

    CONSTRAINT "CursoDisciplina_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CursoToMatricula" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CursoToMatricula_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Curso_codigo_key" ON "Curso"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "CursoDisciplina_cursoId_disciplinaId_semestre_key" ON "CursoDisciplina"("cursoId", "disciplinaId", "semestre");

-- CreateIndex
CREATE INDEX "_CursoToMatricula_B_index" ON "_CursoToMatricula"("B");

-- CreateIndex
CREATE UNIQUE INDEX "precos_mensalidades_cursoId_anoLetivo_key" ON "precos_mensalidades"("cursoId", "anoLetivo");

-- AddForeignKey
ALTER TABLE "turmas" ADD CONSTRAINT "turmas_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Curso" ADD CONSTRAINT "Curso_nivelEnsinoId_fkey" FOREIGN KEY ("nivelEnsinoId") REFERENCES "niveis_ensino"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CursoDisciplina" ADD CONSTRAINT "CursoDisciplina_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CursoDisciplina" ADD CONSTRAINT "CursoDisciplina_disciplinaId_fkey" FOREIGN KEY ("disciplinaId") REFERENCES "disciplinas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "precos_mensalidades" ADD CONSTRAINT "precos_mensalidades_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CursoToMatricula" ADD CONSTRAINT "_CursoToMatricula_A_fkey" FOREIGN KEY ("A") REFERENCES "Curso"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CursoToMatricula" ADD CONSTRAINT "_CursoToMatricula_B_fkey" FOREIGN KEY ("B") REFERENCES "matriculas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
