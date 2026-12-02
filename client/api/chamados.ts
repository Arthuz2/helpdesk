import type { Chamado, ChamadoNaFila, DetalheDoChamado, Prioridade } from '../dominio/chamado';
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

export async function listarFila() {
  const { data } = await api.get<ChamadoNaFila[]>('/chamados/fila');
  return data;
}

export async function listarAtendendo() {
  const { data } = await api.get<ChamadoNaFila[]>('/chamados/atendendo');
  return data;
}

export async function assumirChamado(id: number) {
  const { data } = await api.patch<Chamado>(`/chamados/${id}/assumir`);
  return data;
}

export interface DadosEncaminharChamado {
  tecnicoId: number;
  comentario: string;
}

export async function encaminharChamado(id: number, dados: DadosEncaminharChamado) {
  const { data } = await api.patch<Chamado>(`/chamados/${id}/encaminhar`, dados);
  return data;
}

export async function resolverChamado(id: number, comentario: string) {
  const { data } = await api.patch<Chamado>(`/chamados/${id}/resolver`, { comentario });
  return data;
}

export async function confirmarSolucao(id: number) {
  const { data } = await api.patch<Chamado>(`/chamados/${id}/confirmar`);
  return data;
}

export async function reabrirChamado(id: number, comentario: string) {
  const { data } = await api.patch<Chamado>(`/chamados/${id}/reabrir`, { comentario });
  return data;
}
