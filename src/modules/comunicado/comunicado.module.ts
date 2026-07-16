import { Module } from '@nestjs/common';
import { ComunicadosController } from './comunicado.controller';
import { ComunicadosService } from './comunicado.service';

@Module({
  controllers: [ComunicadosController],
  providers: [ComunicadosService],
  exports: [ComunicadosService]
})
export class ComunicadoModule {}
