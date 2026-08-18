import { IsNumber, IsNotEmpty, IsOptional, IsString, IsArray, IsEnum, IsDateString, Min, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { StatusPlanejamento } from '@prisma/client';
import { CronogramaItemDto } from './cronograma-item.dto';
import { Type } from 'class-transformer';

export class CreatePlanejamentoDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  cursoId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  disciplinaId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  professorId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  bimestre: number;

  @ApiProperty({ example: 2026 })
  @IsNumber()
  @IsNotEmpty()
  anoLetivo: number;

  @ApiProperty({ example: 4 })
  @IsNumber()
  @Min(1)
  cargaHorariaSemanal: number;

  @ApiProperty({ required: false, example: 'Ensinar álgebra básica' })
  @IsOptional()
  @IsString()
  objetivos?: string;

  @ApiProperty({ required: false, example: ['Equações', 'Funções'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  conteudos?: string[];

  @ApiProperty({ required: false, example: 'Aulas expositivas e exercícios' })
  @IsOptional()
  @IsString()
  metodologia?: string;

  @ApiProperty({ required: false, example: ['Quadro', 'Livro'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  recursos?: string[];

  @ApiProperty({ required: false, example: 'Provas e trabalhos' })
  @IsOptional()
  @IsString()
  avaliacao?: string;

  @ApiProperty({ enum: StatusPlanejamento, required: false, default: StatusPlanejamento.rascunho })
  @IsOptional()
  @IsEnum(StatusPlanejamento)
  status?: StatusPlanejamento;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataInicio?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataFim?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CronogramaItemDto)
  cronogramaItens?: CronogramaItemDto[];
}