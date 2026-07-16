-- CreateTable
CREATE TABLE "cronograma_itens" (
    "id" SERIAL NOT NULL,
    "planejamentoId" INTEGER NOT NULL,
    "semana" INTEGER NOT NULL,
    "dataInicio" TIMESTAMP(3) NOT NULL,
    "dataFim" TIMESTAMP(3) NOT NULL,
    "tema" TEXT NOT NULL,
    "conteudo" TEXT NOT NULL,
    "cargaHoraria" INTEGER NOT NULL,
    "atividades" TEXT[],
    "recursos" TEXT[],
    "concluido" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cronograma_itens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "cronograma_itens_planejamentoId_idx" ON "cronograma_itens"("planejamentoId");

-- AddForeignKey
ALTER TABLE "cronograma_itens" ADD CONSTRAINT "cronograma_itens_planejamentoId_fkey" FOREIGN KEY ("planejamentoId") REFERENCES "planejamentos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
