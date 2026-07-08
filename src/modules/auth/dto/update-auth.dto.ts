import { RegisterDto } from './registrar.dto';

import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsString, IsEmail, IsEnum, IsBoolean, MinLength, IsNumber, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

export class UpdateAuthDto extends PartialType(RegisterDto) {

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    nome?: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    apelido?: string; // ← OPCIONAL NA ATUALIZAÇÃO

    @ApiProperty({ required: false })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiProperty({ required: false, minLength: 6 })
    @IsOptional()
    @IsString()
    @MinLength(6)
    senha?: string;

    @ApiProperty({ enum: UserRole, required: false })
    @IsOptional()
    @IsEnum(UserRole)
    role?: UserRole;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsUrl()
    avatar?: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsBoolean()
    ativo?: boolean;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    turmaId?: number;
}
