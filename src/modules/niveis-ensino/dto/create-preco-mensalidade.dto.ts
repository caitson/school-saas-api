import { IsNumber, IsNotEmpty, IsOptional, IsBoolean, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreatePrecoMensalidadeDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  nivelEnsinoId: number;

  @ApiProperty({ example: 2026 })
  @IsNumber()
  @Min(2000)
  @IsNotEmpty()
  anoLetivo: number;

  @ApiProperty({ example: 500.00 })
  @Transform(({ value }) => Number(value))
  @Min(0)
  @IsNotEmpty()
  valorMensalidade: number;

  @ApiProperty({ example: 100.00 })
  @Transform(({ value }) => Number(value))
  @Min(0)
  @IsNotEmpty()
  valorMatricula: number; 

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  descricao?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}