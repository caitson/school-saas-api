import { IsOptional, IsString, IsEnum, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { CargoFuncionario, Departamento } from '@prisma/client';

export class FilterFuncionarioDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Nome do funcionário' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false, description: 'Email do funcionário' })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ required: false, enum: CargoFuncionario, description: 'Cargo' })
  @IsOptional()
  @IsEnum(CargoFuncionario)
  cargo?: CargoFuncionario;

  @ApiProperty({ required: false, enum: Departamento, description: 'Departamento' })
  @IsOptional()
  @IsEnum(Departamento)
  departamento?: Departamento;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ required: false, description: 'Tem usuário vinculado' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  temUsuario?: boolean;

  @ApiProperty({ required: false, description: 'ID do usuário vinculado' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  usuarioId?: number;
}