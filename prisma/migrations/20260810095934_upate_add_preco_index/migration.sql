/*
  Warnings:

  - A unique constraint covering the columns `[cursoId]` on the table `turmas` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE INDEX "turmas_cursoId_idx" ON "turmas"("cursoId");

-- CreateIndex
CREATE UNIQUE INDEX "turmas_cursoId_key" ON "turmas"("cursoId");
