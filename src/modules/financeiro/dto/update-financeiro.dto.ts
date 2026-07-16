import { CreateFinanceiroDto } from './create-financeiro.dto';
import { PartialType } from '@nestjs/swagger';

export class UpdateFinanceiroDto extends PartialType(CreateFinanceiroDto) {}
