/*
  Warnings:

  - You are about to drop the column `contatoResponsavel` on the `alunos` table. All the data in the column will be lost.
  - You are about to drop the column `nif` on the `alunos` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "alunos_nif_key";

-- AlterTable
ALTER TABLE "alunos" DROP COLUMN "contatoResponsavel",
DROP COLUMN "nif",
ALTER COLUMN "dataNascimento" SET DATA TYPE TEXT;
