import type { Chamado, DetalheDoChamado, Prioridade } from '../dominio/chamado';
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

export async function listarMeus() {
  const { data } = await api.get<Chamado[]>('/chamados/meus');
  return data;
}

export async function buscarChamado(id: number) {
  const { data } = await api.get<DetalheDoChamado>(`/chamados/${id}`);
  return data;
}
