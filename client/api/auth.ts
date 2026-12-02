import type { Usuario } from '../dominio/usuario';
import { api } from './cliente';

export interface DadosLogin {
  email: string;
  senha: string;
}

interface RespostaLogin {
  accessToken: string;
  usuario: Usuario;
}

export async function login(dados: DadosLogin) {
  const { data } = await api.post<RespostaLogin>('/auth/login', dados);
  return data;
}

export async function buscarUsuarioLogado() {
  const { data } = await api.get<Usuario>('/auth/me');
  return data;
}
