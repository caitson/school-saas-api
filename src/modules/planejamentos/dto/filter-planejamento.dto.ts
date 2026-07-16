import { IsOptional, IsEnum, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { StatusPlanejamento } from '@prisma/client';

export class FilterPlanejamentoDto extends PaginationDto {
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

  @ApiProperty({ required: false, description: 'ID do professor' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  professorId?: number;

  @ApiProperty({ required: false, description: 'Bimestre' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(4)
  bimestre?: number;

  @ApiProperty({ required: false, description: 'Ano letivo' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  anoLetivo?: number;

  @ApiProperty({ required: false, enum: StatusPlanejamento, description: 'Status do planejamento' })
  @IsOptional()
  @IsEnum(StatusPlanejamento)
  status?: StatusPlanejamento;
}