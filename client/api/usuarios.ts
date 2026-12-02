import type { Papel, Usuario } from '../dominio/usuario';
import { api } from './cliente';

export interface DadosUsuario {
  nome: string;
  email: string;
  senha: string;
  papel: Papel;
  setorId: number;
}

export async function listar() {
  const { data } = await api.get<Usuario[]>('/usuarios');
  return data;
}

export async function criar(dados: DadosUsuario) {
  const { data } = await api.post<Usuario>('/usuarios', dados);
  return data;
}

export async function atualizar(id: number, dados: Partial<DadosUsuario>) {
  const { data } = await api.patch<Usuario>(`/usuarios/${id}`, dados);
  return data;
}

export async function desativar(id: number) {
  const { data } = await api.patch<Usuario>(`/usuarios/${id}/desativar`);
  return data;
}

export async function reativar(id: number) {
  const { data } = await api.patch<Usuario>(`/usuarios/${id}/reativar`);
  return data;
}
