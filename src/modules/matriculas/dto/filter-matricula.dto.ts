import { IsOptional, IsEnum, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { StatusMatricula } from '@prisma/client';

export class FilterMatriculaDto extends PaginationDto {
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

  @ApiProperty({ required: false, description: 'Ano letivo' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  anoLetivo?: number;

  @ApiProperty({ required: false, enum: StatusMatricula, description: 'Status da matrícula' })
  @IsOptional()
  @IsEnum(StatusMatricula)
  statusMatricula?: StatusMatricula;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;
}