export interface AuthenticatedUser {
  id: number;
  nome: string;
  apelido: string;
  email: string;
  role: string;
  ativo: boolean;
  senha: string;
}

export interface JwtUser {
  sub: number;
  email: string;
  role: string;
  nome: string;
}
