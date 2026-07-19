/*
  Warnings:

  - Added the required column `apelido` to the `funcionarios` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "funcionarios" ADD COLUMN     "adresso" TEXT,
ADD COLUMN     "apelido" TEXT NOT NULL;
