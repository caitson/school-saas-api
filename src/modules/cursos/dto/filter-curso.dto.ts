import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsBoolean, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationDto } from 'src/common/dto/pagination.dto';

export class FilterCursoDto extends PaginationDto{
  @ApiPropertyOptional({ example: 'Engenharia' })
  @IsString()
  @IsOptional()
  nome?: string;

  @ApiPropertyOptional({ example: 45343 })
  @IsNumber()
  @IsOptional()
  codigo?: number;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  ativo?: boolean;

  @ApiPropertyOptional({ example: 1 })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  nivelEnsinoId?: number;

  @ApiPropertyOptional({ example: 1, description: 'Página (default 1)' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ example: 10, description: 'Limite por página (default 10)' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;
}