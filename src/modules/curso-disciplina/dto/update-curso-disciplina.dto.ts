import { PartialType } from '@nestjs/swagger';
import { CreateCursoDisciplinaDto } from './create-curso-disciplina.dto';

export class UpdateCursoDisciplinaDto extends PartialType(CreateCursoDisciplinaDto) {}
