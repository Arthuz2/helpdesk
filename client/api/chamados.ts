import type { Chamado, Prioridade } from '../dominio/chamado';
import { api } from './cliente';

export interface DadosAbrirChamado {
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  categoriaId: number;
}

export async function abrirChamado(dados: DadosAbrirChamado) {
  const { data } = await api.post<Chamado>('/chamados', dados);
  return data;
}
