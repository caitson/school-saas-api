import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePrecoCursoDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  cursoId: number;

  @ApiProperty({ example: 2025 })
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  anoLetivo: number;

  @ApiProperty({ example: 500.00 })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Type(() => Number)
  valorMensalidade: number;

  @ApiProperty({ example: 150.00 })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Type(() => Number)
  valorMatricula: number;

  @ApiProperty({ example: 'Preço válido para o ano letivo 2025', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;

  @ApiProperty({ example: true, required: false, default: true })
  @IsBoolean()
  @IsOptional()
  ativo?: boolean;
}