import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDisciplinaDto {
  @ApiProperty({ example: 'Matemática' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'MAT' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ required: false, example: 'Matemática Básica e Avançada' })
  @IsOptional()
  @IsString()
  descricao?: string;

  @ApiProperty({ example: 120 })
  @IsNumber()
  @Min(1)
  cargaHoraria: number;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}