import type { DadosDeCadastro } from '../dominio/cadastro';
import type { Setor } from '../dominio/setor';
import { api } from './cliente';

export async function listarAtivos() {
  const { data } = await api.get<Setor[]>('/setores');
  return data;
}

export async function listarTodos() {
  const { data } = await api.get<Setor[]>('/setores/todos');
  return data;
}

export async function criar(dados: DadosDeCadastro) {
  const { data } = await api.post<Setor>('/setores', dados);
  return data;
}

export async function atualizar(id: number, dados: DadosDeCadastro) {
  const { data } = await api.patch<Setor>(`/setores/${id}`, dados);
  return data;
}

export async function desativar(id: number) {
  const { data } = await api.patch<Setor>(`/setores/${id}/desativar`);
  return data;
}

export async function reativar(id: number) {
  const { data } = await api.patch<Setor>(`/setores/${id}/reativar`);
  return data;
}
