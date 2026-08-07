import { IsOptional, IsString, IsEnum, IsBoolean, IsInt, Min, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { TipoComunicado, StatusComunicado } from '@prisma/client';

export class FilterComunicadoDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Título do comunicado' })
  @IsOptional()
  @IsString()
  titulo?: string;

  @ApiProperty({ required: false, enum: TipoComunicado, description: 'Tipo do comunicado' })
  @IsOptional()
  @IsEnum(TipoComunicado)
  tipo?: TipoComunicado;

  @ApiProperty({ required: false, description: 'ID do remetente' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  remetenteId?: number;

  @ApiProperty({ required: false, description: 'Destinatário' })
  @IsOptional()
  @IsString()
  destinatario?: string;

  @ApiProperty({ required: false, enum: StatusComunicado, description: 'Status' })
  @IsOptional()
  @IsEnum(StatusComunicado)
  status?: StatusComunicado;

  @ApiProperty({ required: false, description: 'Enviado' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  enviado?: boolean;

  @ApiProperty({ required: false, description: 'Data inicial' })
  @IsOptional()
  @IsDateString()
  dataInicio?: string;

  @ApiProperty({ required: false, description: 'Data final' })
  @IsOptional()
  @IsDateString()
  dataFim?: string;

  @ApiProperty({ required: false, description: 'Apenas não lidos' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  naoLido?: boolean;
}