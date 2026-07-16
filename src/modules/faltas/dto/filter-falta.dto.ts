import { IsOptional, IsEnum, IsBoolean, IsInt, Min, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { StatusFalta } from '@prisma/client';

export class FilterFaltaDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'ID do aluno' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  alunoId?: number;

  @ApiProperty({ required: false, description: 'ID da turma' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  turmaId?: number;

  @ApiProperty({ required: false, description: 'ID da disciplina' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  disciplinaId?: number;

  @ApiProperty({ required: false, enum: StatusFalta, description: 'Status da falta' })
  @IsOptional()
  @IsEnum(StatusFalta)
  status?: StatusFalta;

  @ApiProperty({ required: false, description: 'Data inicial' })
  @IsOptional()
  @IsDateString()
  dataInicio?: string;

  @ApiProperty({ required: false, description: 'Data final' })
  @IsOptional()
  @IsDateString()
  dataFim?: string;

  @ApiProperty({ required: false, description: 'Justificada' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  justificada?: boolean;
}