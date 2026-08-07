import { IsOptional, IsEnum, IsNumber, IsInt, Min, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { TipoTransacao, CategoriaTransacao, FormaPagamento, StatusTransacao } from '@prisma/client';

export class FilterTransacaoDto extends PaginationDto {
  @ApiProperty({ required: false, enum: TipoTransacao })
  @IsOptional()
  @IsEnum(TipoTransacao)
  tipo?: TipoTransacao;

  @ApiProperty({ required: false, enum: CategoriaTransacao })
  @IsOptional()
  @IsEnum(CategoriaTransacao)
  categoria?: CategoriaTransacao;

  @ApiProperty({ required: false, enum: StatusTransacao })
  @IsOptional()
  @IsEnum(StatusTransacao)
  status?: StatusTransacao;

  @ApiProperty({ required: false, enum: FormaPagamento })
  @IsOptional()
  @IsEnum(FormaPagamento)
  formaPagamento?: FormaPagamento;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  alunoId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  turmaId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  funcionarioId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataInicio?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataFim?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  valorMin?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  valorMax?: number;
}