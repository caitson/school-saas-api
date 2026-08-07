import { UserRole } from '@prisma/client';
import { IsEmail, IsNotEmpty, IsOptional, IsEnum, IsBoolean, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';;

export class CreateUserDto {
    @ApiProperty({
        example: 'Renam',
        description: 'Nome do usuário',
    })
    @IsString()
    @IsNotEmpty({ message: 'Nome é obrigatório' })
    nome: string;

    @ApiProperty({ example: 'Campintam' })
    @IsString()
    @IsNotEmpty({ message: 'Apelido é obrigatório' })
    apelido: string;

    @ApiProperty({
        example: 'renam@escolar.com',
        description: 'Email do usuário',
    })
    @IsEmail({}, { message: 'Email inválido' })
    @IsNotEmpty({ message: 'Email é obrigatório' })
    email: string;

    @ApiProperty({
        example: 'senha123',
        description: 'Senha do usuário',
        minLength: 6,
    })
    @IsString()
    @IsNotEmpty({ message: 'Senha é obrigatória' })
    @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
    senha: string;

    @ApiProperty({
        enum: UserRole,
        example: UserRole.professor,
        description: 'Tipo de usuário',
    })
    @IsEnum(UserRole, { message: 'Tipo de usuário inválido' })
    @IsNotEmpty({ message: 'Tipo de usuário é obrigatório' })
    role: UserRole;

    @ApiProperty({
        required: false,
        example: 'https://avatar.com/joao.jpg',
        description: 'URL do avatar',
    })
    @IsOptional()
    @IsString()
    avatar?: string;

    @ApiProperty({ required: false, default: true })
    @IsOptional()
    @IsBoolean()
    ativo?: boolean;

    // @ApiProperty({
    //     required: false,
    //     example: 1,
    //     description: 'ID da turma (apenas para alunos)',
    // })
    // @IsOptional()
    // turmaId?: number;
}














