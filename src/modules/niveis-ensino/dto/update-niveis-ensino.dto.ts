import { PartialType } from '@nestjs/swagger';
import { CreateNiveislEnsinoDto } from './create-niveis-ensino.dto';

export class UpdateNiveisEnsinoDto extends PartialType(CreateNiveislEnsinoDto) {}
