import { Module } from '@nestjs/common';
import { NiveisEnsinoService } from './niveis-ensino.service';
import { NiveisEnsinoController } from './niveis-ensino.controller';

@Module({
  controllers: [NiveisEnsinoController],
  providers: [NiveisEnsinoService],
  exports: [NiveisEnsinoService]
})
export class NiveisEnsinoModule {}
