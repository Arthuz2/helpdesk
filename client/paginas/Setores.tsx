import { IconBuilding } from '@tabler/icons-react';
import { PaginaDeCadastro } from '../componentes/cadastros/PaginaDeCadastro';
import type { Cadastro } from '../componentes/cadastros/tipos';
import * as api from '../api/setores';
import { CHAVE_SETORES } from '../hooks/useSetores';

const CADASTRO_DE_SETORES: Cadastro = {
  icone: IconBuilding,
  chave: CHAVE_SETORES,
  api: {
    listarTodos: api.listarTodos,
    criar: api.criar,
    atualizar: api.atualizar,
    desativar: api.desativar,
    reativar: api.reativar,
  },
  textos: {
    titulo: 'Setores',
    descricao: 'As áreas da empresa. Cada usuário pertence a um setor.',
    novo: 'Novo setor',
    editar: 'Editar setor',
    criar: 'Criar setor',
    rotuloNome: 'Nome do setor',
    exemploNome: 'Ex.: Financeiro',
    buscar: 'Buscar setor',
    carregando: 'Carregando setores',
    ativos: 'Ativos',
    inativos: 'Inativos',
    ativo: 'Ativo',
    inativo: 'Inativo',
    nenhumEncontrado: 'Nenhum setor encontrado',
    nenhumAtivo: 'Nenhum setor ativo',
    nenhumInativo: 'Nenhum setor inativo',
    criado: 'Setor criado',
    atualizado: 'Setor atualizado',
    desativado: 'Setor desativado',
    reativado: 'Setor reativado',
    avisoDesativar:
      'O setor deixa de aparecer no cadastro de usuários. Quem já está nele continua como está.',
    avisoReativar: 'O setor volta a aparecer no cadastro de usuários.',
  },
};

export function Setores() {
  return <PaginaDeCadastro cadastro={CADASTRO_DE_SETORES} />;
}
