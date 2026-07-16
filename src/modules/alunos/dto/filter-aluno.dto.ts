import { IsOptional, IsString, IsEnum, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { Genero, StatusInscricao } from '@prisma/client';

export class FilterAlunoDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Nome do aluno' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false, description: 'Email do aluno' })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ required: false, enum: Genero, description: 'Gênero' })
  @IsOptional()
  @IsEnum(Genero)
  genero?: Genero;

  @ApiProperty({ required: false, enum: StatusInscricao, description: 'Status da inscrição' })
  @IsOptional()
  @IsEnum(StatusInscricao)
  statusInscricao?: StatusInscricao;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ required: false, description: 'ID da turma' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  turmaId?: number;
}