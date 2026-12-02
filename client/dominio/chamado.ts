import type { Categoria } from './categoria';
import type { Papel, Usuario } from './usuario';

export const STATUS_CHAMADO = ['ABERTO', 'EM_ATENDIMENTO', 'RESOLVIDO', 'FINALIZADO'] as const;

export type StatusChamado = (typeof STATUS_CHAMADO)[number];

export const PRIORIDADES = ['BAIXA', 'MEDIA', 'ALTA'] as const;

export type Prioridade = (typeof PRIORIDADES)[number];

export const ROTULO_STATUS: Record<StatusChamado, string> = {
  ABERTO: 'Aberto',
  EM_ATENDIMENTO: 'Em atendimento',
  RESOLVIDO: 'Resolvido',
  FINALIZADO: 'Finalizado',
};

export const ROTULO_PRIORIDADE: Record<Prioridade, string> = {
  BAIXA: 'Baixa',
  MEDIA: 'Média',
  ALTA: 'Alta',
};

export interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  status: StatusChamado;
  categoria: Categoria;
  abertoEm: string;
  finalizadoEm: string | null;
}

export interface Pessoa {
  id: number;
  nome: string;
  email: string;
  papel: Papel;
}

export interface Tecnico {
  id: number;
  usuario: Pessoa;
}

export interface ChamadoCompleto extends Chamado {
  solicitante: Usuario;
  tecnico: Tecnico | null;
}

export interface RegistroDoHistorico {
  id: number;
  usuario: Pessoa;
  statusAnterior: StatusChamado | null;
  statusNovo: StatusChamado;
  comentario: string | null;
  criadoEm: string;
}

export interface DetalheDoChamado {
  chamado: ChamadoCompleto;
  historico: RegistroDoHistorico[];
}

export interface ChamadoNaFila extends Chamado {
  solicitante: Pessoa;
}

export interface ResultadoDaPesquisa {
  itens: ChamadoCompleto[];
  total: number;
  pagina: number;
  porPagina: number;
}
