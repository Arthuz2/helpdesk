import type { Papel } from '../dominio/usuario';

export const CAMINHOS = {
  login: '/login',
  abrirChamado: '/chamados/novo',
  meusChamados: '/chamados/meus',
  fila: '/chamados/fila',
  pesquisa: '/chamados',
  chamado: (id: number) => `/chamados/${id}`,
  dashboard: '/dashboard',
  usuarios: '/usuarios',
  setores: '/setores',
  categorias: '/categorias',
};

const PAGINA_INICIAL: Record<Papel, string> = {
  SOLICITANTE: CAMINHOS.meusChamados,
  TECNICO: CAMINHOS.fila,
  ADMIN: CAMINHOS.dashboard,
};

export function paginaInicial(papel: Papel) {
  return PAGINA_INICIAL[papel];
}
