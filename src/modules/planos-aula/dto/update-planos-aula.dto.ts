import { PartialType } from '@nestjs/swagger';
import { CreatePlanoAulaDto } from './create-planos-aula.dto';

export class UpdatePlanosAulaDto extends PartialType(CreatePlanoAulaDto) {}
