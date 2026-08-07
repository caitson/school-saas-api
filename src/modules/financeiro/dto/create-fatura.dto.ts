import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsNumber, IsOptional } from "class-validator";

export class CreateFaturaDto {
    @ApiProperty({ required: true })
    @IsOptional()
    @IsNumber()
    matriculaId: number;
    @ApiProperty({ required: true })
    @IsOptional()
    @IsDateString()
    competencia: string;
    @ApiProperty({ required: false })
    @IsOptional()
    @IsDateString()
    vencimento: string;
    @ApiProperty({ required: true })
    @IsOptional()
    @IsNumber()
    valorOriginal: number;
    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    desconto?: number;
}