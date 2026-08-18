import { Module } from '@nestjs/common';
import { CursoDisciplinaService } from './curso-disciplina.service';
import { CursoDisciplinaController } from './curso-disciplina.controller';

@Module({
  controllers: [CursoDisciplinaController],
  providers: [CursoDisciplinaService],
  exports: [CursoDisciplinaService],
})
export class CursoDisciplinaModule {}
