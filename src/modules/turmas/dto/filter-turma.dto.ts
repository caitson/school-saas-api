import { IsOptional, IsString, IsEnum, IsBoolean, IsInt, Min, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { Turno } from '@prisma/client';

export class FilterTurmaDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Nome da turma' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false, description: 'Código da turma' })
  @IsOptional()
  @IsString()
  codigo?: string;

  @ApiProperty({ required: false, description: 'Ano' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(2000)
  ano?: number;

  @ApiProperty({ required: false, enum: Turno, description: 'Turno' })
  @IsOptional()
  @IsEnum(Turno)
  turno?: Turno;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ required: false, description: 'ID do professor' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  professorId?: number;
}