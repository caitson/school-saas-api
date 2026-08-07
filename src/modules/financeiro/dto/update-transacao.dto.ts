import { PartialType } from '@nestjs/mapped-types';
import { CreateTransacaoDto } from './create-transacao.dto';
import { IsOptional, IsString, IsEnum, IsNumber, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoTransacao, CategoriaTransacao, FormaPagamento, StatusTransacao } from '@prisma/client';

export class UpdateTransacaoDto extends PartialType(CreateTransacaoDto) {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(TipoTransacao)
  tipo?: TipoTransacao;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(CategoriaTransacao)
  categoria?: CategoriaTransacao;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  descricao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  valor?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  data?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(FormaPagamento)
  formaPagamento?: FormaPagamento;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(StatusTransacao)
  status?: StatusTransacao;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  alunoId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  turmaId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  funcionarioId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  responsavel?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  comprovante?: string;
}