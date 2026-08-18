import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsNumber, IsBoolean, Min} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCursoDto {
  @ApiProperty({ example: 'Engenharia de Software' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'ENG-SOFT' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ example: 'Curso de graduação em Engenharia de Software', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;

  @ApiProperty({ example: 1, required: false, description: 'ID do nível de ensino (opcional)' })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  nivelEnsinoId?: number;

  @ApiProperty({ example: 3200, required: false, description: 'Carga horária total em horas' })
  @IsNumber()
  @IsOptional()
  @Min(1)
  @Type(() => Number)
  cargaHorariaTotal?: number;

  @ApiProperty({ example: 48, required: false, description: 'Duração em meses' })
  @IsNumber()
  @IsOptional()
  @Min(1)
  @Type(() => Number)
  duracaoMeses?: number;

  @ApiProperty({ example: true, required: false, default: true })
  @IsBoolean()
  @IsOptional()
  ativo?: boolean;
}