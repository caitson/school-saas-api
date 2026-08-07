/*
  Warnings:

  - You are about to drop the column `dataCriacao` on the `disciplinas` table. All the data in the column will be lost.
  - You are about to drop the column `dataRegistro` on the `faltas` table. All the data in the column will be lost.
  - You are about to drop the column `dataCriacao` on the `turmas` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `faltas` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "disciplinas" DROP COLUMN "dataCriacao",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "faltas" DROP COLUMN "dataRegistro",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "turmas" DROP COLUMN "dataCriacao",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
