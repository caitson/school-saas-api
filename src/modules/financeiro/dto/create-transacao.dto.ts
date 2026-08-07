import { IsString, IsNotEmpty, IsEnum, IsNumber, IsOptional, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoTransacao, CategoriaTransacao, FormaPagamento, StatusTransacao } from '@prisma/client';

export class CreateTransacaoDto {
  @ApiProperty({ enum: TipoTransacao, example: TipoTransacao.receita })
  @IsEnum(TipoTransacao, { message: 'Tipo inválido' })
  @IsNotEmpty({ message: 'Tipo é obrigatório' })
  tipo: TipoTransacao;

  @ApiProperty({ enum: CategoriaTransacao, example: CategoriaTransacao.mensalidade })
  @IsEnum(CategoriaTransacao, { message: 'Categoria inválida' })
  @IsNotEmpty({ message: 'Categoria é obrigatória' })
  categoria: CategoriaTransacao;

  @ApiProperty({ example: 'Mensalidade - João Silva' })
  @IsString()
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  descricao: string;

  @ApiProperty({ example: 25000 })
  @IsNumber()
  @Min(0, { message: 'Valor não pode ser negativo' })
  @IsNotEmpty({ message: 'Valor é obrigatório' })
  valor: number;

  @ApiProperty({ example: '2024-06-01', required: false })
  @IsOptional()
  @IsDateString()
  data?: string;

  @ApiProperty({ enum: FormaPagamento, example: FormaPagamento.transferencia })
  @IsEnum(FormaPagamento, { message: 'Forma de pagamento inválida' })
  @IsNotEmpty({ message: 'Forma de pagamento é obrigatória' })
  formaPagamento: FormaPagamento;

  @ApiProperty({ enum: StatusTransacao, required: false, default: StatusTransacao.pendente })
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

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  faturaId?: number;;
}