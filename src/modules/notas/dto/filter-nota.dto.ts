import { IsOptional, IsNumber, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class FilterNotaDto extends PaginationDto {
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

  @ApiProperty({ required: false, description: 'Bimestre' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(4)
  bimestre?: number;

  @ApiProperty({ required: false, description: 'Valor mínimo' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  valorMin?: number;

  @ApiProperty({ required: false, description: 'Valor máximo' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Max(10)
  valorMax?: number;
}