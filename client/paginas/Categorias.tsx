import { IconCategory } from '@tabler/icons-react';
import { PaginaDeCadastro } from '../componentes/cadastros/PaginaDeCadastro';
import type { Cadastro } from '../componentes/cadastros/tipos';
import * as api from '../api/categorias';
import { CHAVE_CATEGORIAS } from '../hooks/useCategorias';

const CADASTRO_DE_CATEGORIAS: Cadastro = {
  icone: IconCategory,
  chave: CHAVE_CATEGORIAS,
  api: {
    listarTodos: api.listarTodas,
    criar: api.criar,
    atualizar: api.atualizar,
    desativar: api.desativar,
    reativar: api.reativar,
  },
  textos: {
    titulo: 'Categorias',
    descricao: 'Os tipos de problema que o solicitante escolhe ao abrir um chamado.',
    novo: 'Nova categoria',
    editar: 'Editar categoria',
    criar: 'Criar categoria',
    rotuloNome: 'Nome da categoria',
    exemploNome: 'Ex.: Impressora',
    buscar: 'Buscar categoria',
    carregando: 'Carregando categorias',
    ativos: 'Ativas',
    inativos: 'Inativas',
    ativo: 'Ativa',
    inativo: 'Inativa',
    nenhumEncontrado: 'Nenhuma categoria encontrada',
    nenhumAtivo: 'Nenhuma categoria ativa',
    nenhumInativo: 'Nenhuma categoria inativa',
    criado: 'Categoria criada',
    atualizado: 'Categoria atualizada',
    desativado: 'Categoria desativada',
    reativado: 'Categoria reativada',
    avisoDesativar:
      'A categoria deixa de aparecer ao abrir um chamado. Os chamados antigos continuam com ela.',
    avisoReativar: 'A categoria volta a aparecer ao abrir um chamado.',
  },
};

export function Categorias() {
  return <PaginaDeCadastro cadastro={CADASTRO_DE_CATEGORIAS} />;
}
