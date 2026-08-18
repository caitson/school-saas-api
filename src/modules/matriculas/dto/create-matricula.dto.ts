import { IsString, IsNotEmpty, IsNumber, IsOptional, IsEnum, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { StatusMatricula } from '@prisma/client';
import { Transform } from 'class-transformer';

export class CreateMatriculaDto {
  @ApiProperty({ example: 'cm...' })
  @IsNumber()
  @IsNotEmpty()
  alunoId?: number;

  @ApiProperty({ example: 'cm...' })
  @IsNumber()
  @IsNotEmpty()
  cursoId?: number;

  @ApiProperty({ example: 2026 })
  @IsNumber()
  @IsNotEmpty()
  anoLetivo: number;

  @ApiProperty({ example: 200.00 })
  @Transform(({ value }) => Number(value))
  @Min(0)
  valorMatricula: number;

  @ApiProperty({ example: 500.00 })
  @Transform(({ value }) => Number(value))
  @Min(0)
  valorMensalidade: number;

  @ApiProperty({ example: 10.00, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  desconto?: number;

  @ApiProperty({ example: 'Cartão de Crédito', required: false })
  @IsOptional()
  @IsString()
  formaPagamento?: string;

  @ApiProperty({ enum: StatusMatricula, required: false, default: StatusMatricula.pendente })
  @IsOptional()
  @IsEnum(StatusMatricula)
  statusMatricula?: StatusMatricula;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;
}