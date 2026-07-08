import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsEnum, IsNumber, IsOptional, IsString, IsUrl, MinLength } from 'class-validator';
import { UserRole } from '@prisma/client';

export class UpdateUserDto extends PartialType(CreateUserDto) {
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
