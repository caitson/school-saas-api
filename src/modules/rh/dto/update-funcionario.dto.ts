import { PartialType } from '@nestjs/mapped-types';
import { CreateFuncionarioDto } from './create-funcionario.dto';
import { IsOptional, IsString, IsEmail, IsEnum, IsBoolean, IsNumber, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CargoFuncionario, Departamento } from '@prisma/client';

export class UpdateFuncionarioDto extends PartialType(CreateFuncionarioDto) {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  telefone?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  nif?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataNascimento?: string;

  @ApiProperty({ enum: CargoFuncionario, required: false })
  @IsOptional()
  @IsEnum(CargoFuncionario)
  cargo?: CargoFuncionario;

  @ApiProperty({ enum: Departamento, required: false })
  @IsOptional()
  @IsEnum(Departamento)
  departamento?: Departamento;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  salario?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataAdmissao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataDemissao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  formacao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  especialidade?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  usuarioId?: number;
}