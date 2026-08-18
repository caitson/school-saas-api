import { IsOptional, IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class FilterNivelDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Nome do nível' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false, description: 'Código do nível' })
  @IsOptional()
  @IsString()
  codigo?: string;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;
}