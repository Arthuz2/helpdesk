import { createContext } from 'react';
import type { DadosLogin } from '../api/auth';
import type { Usuario } from '../dominio/usuario';

export interface Sessao {
  usuario: Usuario | null;
  carregando: boolean;
  erro: Error | null;
  expirou: boolean;
  entrar: (dados: DadosLogin) => Promise<Usuario>;
  sair: () => void;
  tentarDeNovo: () => void;
}

export const SessaoContexto = createContext<Sessao | null>(null);
