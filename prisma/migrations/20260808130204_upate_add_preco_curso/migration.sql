/*
  Warnings:

  - You are about to drop the column `precoMensalidadeId` on the `matriculas` table. All the data in the column will be lost.
  - You are about to drop the `precos_mensalidades` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "matriculas" DROP CONSTRAINT "matriculas_precoMensalidadeId_fkey";

-- DropForeignKey
ALTER TABLE "precos_mensalidades" DROP CONSTRAINT "precos_mensalidades_cursoId_fkey";

-- AlterTable
ALTER TABLE "matriculas" DROP COLUMN "precoMensalidadeId",
ADD COLUMN     "precoId" INTEGER;

-- DropTable
DROP TABLE "precos_mensalidades";

-- CreateTable
CREATE TABLE "PrecoCurso" (
    "id" SERIAL NOT NULL,
    "cursoId" INTEGER NOT NULL,
    "anoLetivo" INTEGER NOT NULL,
    "valorMensalidade" DECIMAL(10,2) NOT NULL,
    "valorMatricula" DECIMAL(10,2) NOT NULL,
    "descricao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PrecoCurso_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PrecoCurso_cursoId_anoLetivo_key" ON "PrecoCurso"("cursoId", "anoLetivo");

-- CreateIndex
CREATE INDEX "Curso_codigo_idx" ON "Curso"("codigo");

-- AddForeignKey
ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_precoId_fkey" FOREIGN KEY ("precoId") REFERENCES "PrecoCurso"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrecoCurso" ADD CONSTRAINT "PrecoCurso_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
