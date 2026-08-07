import { IsNumber, IsNotEmpty, IsOptional, IsString, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateNotaDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  alunoId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  turmaId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  disciplinaId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  @Max(4)
  @IsNotEmpty()
  bimestre: number;

  @ApiProperty({ example: 8.5 })
  @IsNumber()
  @Min(0)
  @Max(10)
  @IsNotEmpty()
  valor: number;

  @ApiProperty({ required: false, example: 1.0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  peso?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;
}