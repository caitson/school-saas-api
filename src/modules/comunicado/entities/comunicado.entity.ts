import { TipoComunicado, StatusComunicado } from '@prisma/client';

export class ComunicadoEntity {
  id: number;
  titulo: string;
  tipo: TipoComunicado;
  remetenteId: number;
  remetente?: {
    id: number;
    nome: string;
    apelido: string;
    email: string;
  };
  destinatario: string;
  destinatarioNome?: string;
  mensagem: string;
  data: Date;
  status: StatusComunicado;
  enviado: boolean;
  dataEnvio?: Date;
  dataLeitura?: Date;
  lidoPor?: number;
  observacao?: string;
  createdAt: Date;
  updatedAt: Date;
  anexos?: ComunicadoAnexoEntity[];
  respostas?: ComunicadoRespostaEntity[];
  visualizacoes?: ComunicadoVisualizacaoEntity[];
}

export class ComunicadoAnexoEntity {
  id: number;
  comunicadoId: number;
  nome: string;
  url: string;
  tamanho?: number;
  tipo?: string;
  createdAt: Date;
}

export class ComunicadoRespostaEntity {
  id: number;
  comunicadoId: number;
  usuarioId: number;
  usuario?: {
    id: number;
    nome: string;
    apelido: string;
  };
  mensagem: string;
  createdAt: Date;
}

export class ComunicadoVisualizacaoEntity {
  id: number;
  comunicadoId: number;
  usuarioId: number;
  usuario?: {
    id: number;
    nome: string;
    apelido: string;
  };
  visualizadoEm: Date;
}