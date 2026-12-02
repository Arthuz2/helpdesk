import type { DadosDeCadastro } from '../dominio/cadastro';
import type { Categoria } from '../dominio/categoria';
import { api } from './cliente';

export async function listarAtivas() {
  const { data } = await api.get<Categoria[]>('/categorias');
  return data;
}

export async function listarTodas() {
  const { data } = await api.get<Categoria[]>('/categorias/todas');
  return data;
}

export async function criar(dados: DadosDeCadastro) {
  const { data } = await api.post<Categoria>('/categorias', dados);
  return data;
}

export async function atualizar(id: number, dados: DadosDeCadastro) {
  const { data } = await api.patch<Categoria>(`/categorias/${id}`, dados);
  return data;
}

export async function desativar(id: number) {
  const { data } = await api.patch<Categoria>(`/categorias/${id}/desativar`);
  return data;
}

export async function reativar(id: number) {
  const { data } = await api.patch<Categoria>(`/categorias/${id}/reativar`);
  return data;
}
