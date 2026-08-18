import { PartialType } from '@nestjs/swagger';
import { CreateNiveisDto } from './create-niveis.dto';

export class UpdateNiveisDto extends PartialType(CreateNiveisDto) {}
