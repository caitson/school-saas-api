import { PartialType } from '@nestjs/mapped-types';
import { CreatePrecoMensalidadeDto } from './create-preco-mensalidade.dto';

export class UpdatePrecoMensalidadeDto extends PartialType(CreatePrecoMensalidadeDto) {}