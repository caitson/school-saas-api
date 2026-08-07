import { IsArray, IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CronogramaItemDto {
  @IsNumber()
  @Min(1)
  semana: number;

  @IsDateString()
  dataInicio: string;

  @IsDateString()
  dataFim: string;

  @IsString()
  @IsNotEmpty()
  tema: string;

  @IsString()
  @IsNotEmpty()
  conteudo: string;

  @IsNumber()
  @Min(0)
  cargaHoraria: number;

  @IsArray()
  @IsString({ each: true })
  atividades: string[];

  @IsArray()
  @IsString({ each: true })
  recursos: string[];

  @IsBoolean()
  concluido: boolean;
}