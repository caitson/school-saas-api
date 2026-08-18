import { IsOptional, IsString, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class FilterDisciplinaDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Nome da disciplina' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false, description: 'Código da disciplina' })
  @IsOptional()
  @IsString()
  codigo?: string;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;

  // @ApiProperty({ required: false, description: 'Carga horária mínima' })
  // @IsOptional()
  // @Type(() => Number)
  // @IsInt()
  // @Min(0)
  // cargaHorariaMin?: number;

  @ApiProperty({ required: false, description: 'ID de professor' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  professorId?: number;


  @ApiProperty({ required: false, description: 'Turma ID' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  turmaId?: number;

  @ApiProperty({ required: false, description: 'Ano letivo ' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  anoLetivo?: number;

  @ApiProperty({ required: false, description: 'Carga horária máxima' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  cargaHorariaMax?: number;
}