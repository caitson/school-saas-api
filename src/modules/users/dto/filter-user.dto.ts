import { IsOptional, IsString, IsEmail, IsEnum, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { UserRole } from '@prisma/client';

export class FilterUserDto extends PaginationDto {
  @ApiProperty({ required: false, description: 'Nome do usuário' })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ required: false, description: 'Email do usuário' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ required: false, enum: UserRole, description: 'Role do usuário' })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiProperty({ required: false, description: 'Ativo' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ required: false, description: 'ID do aluno (para filtrar usuários com aluno)' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  alunoId?: number;

  @ApiProperty({ required: false, description: 'Tem aluno associado' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  hasAluno?: boolean;
}