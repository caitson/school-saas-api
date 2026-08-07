/*
  Warnings:

  - You are about to drop the column `data` on the `comunicados` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "comunicados_data_idx";

-- AlterTable
ALTER TABLE "comunicados" DROP COLUMN "data";
