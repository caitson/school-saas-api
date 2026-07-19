import { IsString, IsNotEmpty, IsEmail, IsOptional, IsEnum, IsBoolean, IsNumber, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CargoFuncionario, Departamento } from '@prisma/client';

export class CreateFuncionarioDto {
  @ApiProperty({ example: 'Ana Paula Santos' })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @ApiProperty({ example: 'Ana Paula Santos' })
  @IsString()
  @IsNotEmpty({ message: 'Apelido é obrigatório' })
  apelido: string;

  @ApiProperty({ example: 'ana.santos@escola.com', required: false })
  @IsOptional()
  @IsEmail({}, { message: 'Email inválido' })
  email?: string;

  @ApiProperty({ example: '954544444', required: false })
  @IsOptional()
  @IsString()
  telefone?: string;

  @ApiProperty({ example: '111-111', required: false })
  @IsOptional()
  @IsString()
  nif?: string;

  @ApiProperty({ example: '1985-05-15', required: false })
  @IsOptional()
  @IsDateString()
  dataNascimento?: string;

  @ApiProperty({ enum: CargoFuncionario, example: CargoFuncionario.coordenador })
  @IsEnum(CargoFuncionario, { message: 'Cargo inválido' })
  @IsNotEmpty({ message: 'Cargo é obrigatório' })
  cargo: CargoFuncionario;

  @ApiProperty({ enum: Departamento, example: Departamento.pedagogia })
  @IsEnum(Departamento, { message: 'Departamento inválido' })
  @IsNotEmpty({ message: 'Departamento é obrigatório' })
  departamento: Departamento;

  @ApiProperty({ example: 8500, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Salário não pode ser negativo' })
  salario?: number;

  @ApiProperty({ example: '2020-01-15', required: false })
  @IsOptional()
  @IsDateString()
  dataAdmissao?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ example: 'Licenciatura em Pedagogia', required: false })
  @IsOptional()
  @IsString()
  formacao?: string;

  @ApiProperty({ example: 'Especialista em Educação', required: false })
  @IsOptional()
  @IsString()
  especialidade?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;

  @ApiProperty({ required: false, description: 'ID do usuário para vincular ao sistema' })
  @IsOptional()
  @IsNumber()
  usuarioId?: number;
}