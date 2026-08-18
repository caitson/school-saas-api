import { IsString, IsNotEmpty, IsNumber, IsEnum, IsOptional, IsBoolean, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Turno } from '@prisma/client';

export class CreateTurmaDto {
  @ApiProperty({ example: 'Turma A - 1º Ano' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'TURMA-2026-A' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ example: 2026 })
  @IsNumber()
  @IsNotEmpty()
  ano: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsOptional()
  serie?: number;

  @ApiProperty({ enum: Turno, example: Turno.manha })
  @IsEnum(Turno)
  @IsNotEmpty()
  turno: Turno;

  @ApiProperty({ example: 30 })
  @IsNumber()
  @Min(1)
  @Max(60)
  capacidade: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  cursoId: number;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}