import { Module } from '@nestjs/common';
import { PlanosAulaService } from './planos-aula.service';
import { PlanosAulaController } from './planos-aula.controller';

@Module({
  controllers: [PlanosAulaController],
  providers: [PlanosAulaService],
})
export class PlanosAulaModule {}
