import type { Icon } from '@tabler/icons-react';
import type { DadosDeCadastro, ItemDeCadastro } from '../../dominio/cadastro';

export interface ApiDeCadastro {
  listarTodos: () => Promise<ItemDeCadastro[]>;
  criar: (dados: DadosDeCadastro) => Promise<ItemDeCadastro>;
  atualizar: (id: number, dados: DadosDeCadastro) => Promise<ItemDeCadastro>;
  desativar: (id: number) => Promise<ItemDeCadastro>;
  reativar: (id: number) => Promise<ItemDeCadastro>;
}

export interface TextosDeCadastro {
  titulo: string;
  descricao: string;
  novo: string;
  editar: string;
  criar: string;
  rotuloNome: string;
  exemploNome: string;
  buscar: string;
  carregando: string;
  ativos: string;
  inativos: string;
  ativo: string;
  inativo: string;
  nenhumEncontrado: string;
  nenhumAtivo: string;
  nenhumInativo: string;
  criado: string;
  atualizado: string;
  desativado: string;
  reativado: string;
  avisoDesativar: string;
  avisoReativar: string;
}

export interface Cadastro {
  textos: TextosDeCadastro;
  icone: Icon;
  chave: string;
  api: ApiDeCadastro;
}
