import { IsString, IsNotEmpty, IsEnum, IsOptional, IsBoolean, IsDateString, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TipoComunicado, StatusComunicado } from '@prisma/client';

export class CreateComunicadoDto {
  @ApiProperty({ example: 'Reunião de Pais e Mestres' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ enum: TipoComunicado, example: TipoComunicado.convite })
  @IsEnum(TipoComunicado)
  @IsNotEmpty()
  tipo: TipoComunicado;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  remetenteId: number;

  @ApiProperty({ 
    example: 'todos-alunos', 
    description: 'Destinatário: todos-alunos, todos-professores, todos-funcionarios, turma-{id}, aluno-{id}' 
  })
  @IsString()
  @IsNotEmpty()
  destinatario: string;

  @ApiProperty({ example: 'Todos os pais', required: false })
  @IsOptional()
  @IsString()
  destinatarioNome?: string;

  @ApiProperty({ example: 'Convidamos todos os pais para a reunião...' })
  @IsString()
  @IsNotEmpty()
  mensagem: string;

  @ApiProperty({ required: false, default: 'rascunho' })
  @IsOptional()
  @IsEnum(StatusComunicado)
  status?: StatusComunicado;

  @ApiProperty({ required: false, default: false })
  @IsOptional()
  @IsBoolean()
  enviado?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  dataEnvio?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  observacao?: string;

  @ApiProperty({ required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  anexos?: string[];
}