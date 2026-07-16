import { PartialType } from '@nestjs/mapped-types';
import { CreateComunicadoDto } from './create-comunicado.dto';
import { IsOptional, IsString, IsEnum, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { StatusComunicado, TipoComunicado } from '@prisma/client';

export class UpdateComunicadoDto extends PartialType(CreateComunicadoDto) {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  titulo?: string;

  @ApiProperty({ enum: TipoComunicado, required: false })
  @IsOptional()
  @IsEnum(TipoComunicado)
  tipo?: TipoComunicado;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  destinatario?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  destinatarioNome?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  mensagem?: string;

  @ApiProperty({ enum: StatusComunicado, required: false })
  @IsOptional()
  @IsEnum(StatusComunicado)
  status?: StatusComunicado;

  @ApiProperty({ required: false })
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
}