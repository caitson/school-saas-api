import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCursoDisciplinaDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  cursoId: number;

  @ApiProperty({ example: 5 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  disciplinaId: number;

  @ApiProperty({ example: 1, required: false, description: 'Semestre ou módulo' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  semestre?: number;

  @ApiProperty({ example: 60, description: 'Carga horária da disciplina neste curso' })
  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  @Type(() => Number)
  cargaHoraria: number;

  @ApiProperty({ example: 'obrigatoria', required: false, enum: ['obrigatoria', 'optativa', 'eletiva'] })
  @IsString()
  @IsOptional()
  tipo?: string;

  @ApiProperty({ example: 1, required: false, description: 'Ordem sugerida' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  ordem?: number;
}