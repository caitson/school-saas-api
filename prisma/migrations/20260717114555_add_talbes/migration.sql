/*
  Warnings:

  - Added the required column `nivelEnsinoId` to the `turmas` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "matriculas" ADD COLUMN     "precoMensalidadeId" INTEGER;

-- AlterTable
ALTER TABLE "turmas" ADD COLUMN     "nivelEnsinoId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "niveis_ensino" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "descricao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "niveis_ensino_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "precos_mensalidades" (
    "id" SERIAL NOT NULL,
    "nivelEnsinoId" INTEGER NOT NULL,
    "anoLetivo" INTEGER NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "descricao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "precos_mensalidades_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "niveis_ensino_codigo_key" ON "niveis_ensino"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "precos_mensalidades_nivelEnsinoId_anoLetivo_key" ON "precos_mensalidades"("nivelEnsinoId", "anoLetivo");

-- AddForeignKey
ALTER TABLE "turmas" ADD CONSTRAINT "turmas_nivelEnsinoId_fkey" FOREIGN KEY ("nivelEnsinoId") REFERENCES "niveis_ensino"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_precoMensalidadeId_fkey" FOREIGN KEY ("precoMensalidadeId") REFERENCES "precos_mensalidades"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "precos_mensalidades" ADD CONSTRAINT "precos_mensalidades_nivelEnsinoId_fkey" FOREIGN KEY ("nivelEnsinoId") REFERENCES "niveis_ensino"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
