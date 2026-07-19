import { IsString, IsNotEmpty, IsOptional, IsBoolean} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateNiveislEnsinoDto {
  @ApiProperty({ example: 'Jardim' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'JARDIM' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ required: false, example: 'Educação Infantil (1-4 anos)' })
  @IsOptional()
  @IsString()
  descricao?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean;
}