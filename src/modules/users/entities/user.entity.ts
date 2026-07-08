import { UserRole } from '@prisma/client';

export class User {
  id: number;
  nome: string;
  email: string;
  senha: string;
  role: UserRole;
  ativo: boolean;
  dataCadastro: Date;
  turmaId: number;
}
