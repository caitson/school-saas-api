/*
  Warnings:

  - You are about to drop the column `valor` on the `precos_mensalidades` table. All the data in the column will be lost.
  - Added the required column `valorMatricula` to the `matriculas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valorMatricula` to the `precos_mensalidades` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valorMensalidade` to the `precos_mensalidades` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "matriculas" ADD COLUMN     "valorMatricula" DECIMAL(10,2) NOT NULL;

-- AlterTable
ALTER TABLE "precos_mensalidades" DROP COLUMN "valor",
ADD COLUMN     "valorMatricula" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "valorMensalidade" DECIMAL(10,2) NOT NULL;
