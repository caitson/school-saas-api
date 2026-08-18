/*
  Warnings:

  - You are about to drop the column `cargaHoraria` on the `disciplinas` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "CursoDisciplina" ADD COLUMN     "peso" DECIMAL(5,2);

-- AlterTable
ALTER TABLE "disciplinas" DROP COLUMN "cargaHoraria";
