import { PartialType } from "@nestjs/swagger";
import { CreatePrecoCursoDto } from "./create-preco-curso.dto";

export class UpdatePrecoCursoDto extends PartialType(CreatePrecoCursoDto) {}