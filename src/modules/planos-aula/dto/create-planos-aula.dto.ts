import { IsNumber, IsNotEmpty, IsOptional, IsString, IsArray, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePlanoAulaDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  planejamentoId: number;

  @ApiProperty({ example: 'Aula 1 - Introdução à Álgebra' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 'Compreender os conceitos básicos de álgebra' })
  @IsString()
  @IsNotEmpty()
  objetivo: string;

  @ApiProperty({ example: 90 })
  @IsNumber()
  @Min(1)
  duracao: number;

  @ApiProperty({ example: ['Quadro', 'Livro', 'Calculadora'] })
  @IsArray()
  @IsString({ each: true })
  materiais: string[];

  @ApiProperty({ example: 'Explicação teórica seguida de exercícios práticos' })
  @IsString()
  @IsNotEmpty()
  desenvolvimento: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  avaliacao?: string;

  @ApiProperty({ example: '2026-02-10' })
  @IsDateString()
  @IsNotEmpty()
  data: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;
}