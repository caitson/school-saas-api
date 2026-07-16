import { IsNumber, IsNotEmpty, IsOptional, IsString, IsBoolean, IsDateString, IsEnum, IsDate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { StatusFalta } from '@prisma/client';

export class CreateFaltaDto {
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

  @ApiProperty({ example: '2026-02-10' })
  @IsDateString()
  @IsNotEmpty()
  data: string;

  @ApiProperty({ required: false, default: false })
  @IsOptional()
  @IsBoolean()
  justificada?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  justificativa?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDate()
  dataJustificativa?: Date;

  @ApiProperty({ enum: StatusFalta, required: false, default: StatusFalta.registrada })
  @IsOptional()
  @IsEnum(StatusFalta)
  status?: StatusFalta;
}