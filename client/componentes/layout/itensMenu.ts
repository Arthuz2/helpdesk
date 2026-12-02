import {
  IconBuilding,
  IconCategory,
  IconClipboardList,
  IconInbox,
  IconLayoutDashboard,
  IconSearch,
  IconUsers,
  type Icon,
} from '@tabler/icons-react';
import { CAMINHOS } from '../../nucleo/caminhos';
import type { Papel } from '../../dominio/usuario';

export interface ItemMenu {
  rotulo: string;
  caminho: string;
  icone: Icon;
  perfis: Papel[];
  emConstrucao?: boolean;
}

export interface SecaoMenu {
  titulo: string;
  itens: ItemMenu[];
}

const TODOS: Papel[] = ['SOLICITANTE', 'TECNICO', 'ADMIN'];
const ATENDENTES: Papel[] = ['TECNICO', 'ADMIN'];
const ADMIN: Papel[] = ['ADMIN'];

const SECOES: SecaoMenu[] = [
  {
    titulo: 'Visão geral',
    itens: [
      {
        rotulo: 'Dashboard',
        caminho: CAMINHOS.dashboard,
        icone: IconLayoutDashboard,
        perfis: ADMIN,
        emConstrucao: true,
      },
    ],
  },
  {
    titulo: 'Chamados',
    itens: [
      {
        rotulo: 'Fila',
        caminho: CAMINHOS.fila,
        icone: IconInbox,
        perfis: ATENDENTES,
        emConstrucao: true,
      },
      {
        rotulo: 'Meus chamados',
        caminho: CAMINHOS.meusChamados,
        icone: IconClipboardList,
        perfis: TODOS,
        emConstrucao: true,
      },
      {
        rotulo: 'Pesquisa',
        caminho: CAMINHOS.pesquisa,
        icone: IconSearch,
        perfis: ATENDENTES,
        emConstrucao: true,
      },
    ],
  },
  {
    titulo: 'Cadastros',
    itens: [
      {
        rotulo: 'Usuários',
        caminho: CAMINHOS.usuarios,
        icone: IconUsers,
        perfis: ADMIN,
        emConstrucao: true,
      },
      {
        rotulo: 'Setores',
        caminho: CAMINHOS.setores,
        icone: IconBuilding,
        perfis: ADMIN,
        emConstrucao: true,
      },
      {
        rotulo: 'Categorias',
        caminho: CAMINHOS.categorias,
        icone: IconCategory,
        perfis: ADMIN,
        emConstrucao: true,
      },
    ],
  },
];

export function secoesDoPerfil(papel: Papel) {
  return SECOES.map((secao) => ({
    titulo: secao.titulo,
    itens: secao.itens.filter((item) => item.perfis.includes(papel)),
  })).filter((secao) => secao.itens.length > 0);
}
