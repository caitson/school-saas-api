import { Module } from '@nestjs/common';
import { PlanejamentosService } from './planejamentos.service';
import { PlanejamentosController } from './planejamentos.controller';

@Module({
  controllers: [PlanejamentosController],
  providers: [PlanejamentosService],
})
export class PlanejamentosModule {}
