import { IsString, IsNotEmpty, IsEmail, IsOptional, IsEnum, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Genero } from '@prisma/client';
import { CreateAlunoDto } from './create-aluno.dto';

export class UpdateAlunoDto extends PartialType(CreateAlunoDto) {
    @ApiProperty({ example: 'João Silva Santos' })
    @IsString()
    @IsNotEmpty()
    nome: string;

    @ApiProperty({ example: 'João' })
    @IsString()
    @IsNotEmpty()
    apelido: string;

    @ApiProperty({ example: 'joao.silva@escola.com' })
    @IsEmail()
    email?: string;

    @ApiProperty({ example: '2000-01-15' })
    @IsDateString()
    @IsNotEmpty()
    dataNascimento: string;

    @ApiProperty({ enum: Genero, example: Genero.M })
    @IsEnum(Genero)
    @IsNotEmpty()
    genero: Genero;

    // @ApiProperty({ example: '123.456.789-00' })
    // @IsString()
    // nif?: string;

    @ApiProperty({ example: '(11) 99999-9999' })
    @IsString()
    telefone?: string;

    @ApiProperty({ example: 'Rua das Flores, 123' })
    @IsString()
    endereco?: string;

    @ApiProperty({ example: 'Carlos Silva' })
    @IsString()
    nomePai?: string;

    @ApiProperty({ example: 'Maria Silva' })
    @IsString()
    nomeMae?: string;

    @ApiProperty({ example: '(11) 98888-8888' })
    @IsString()
    telefoneResponsavel?: string;

    @ApiProperty({ example: 'Carlos Silva' })
    @IsString()
    responsavel?: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    observacao?: string;

    @ApiProperty({ required: false, default: true })
    @IsOptional()
    @IsBoolean()
    ativo?: boolean;

    // @ApiProperty({ example: '2000-01-15' })
    // @IsDateString()
    // @IsNotEmpty()
    // dataInscricao: Date;
}
