import { IconHeadset, IconShieldCheck, IconUser, type Icon } from '@tabler/icons-react';
import { PAPEIS, type Papel, ROTULO_PAPEL } from '../../dominio/usuario';

interface DetalhesDoPapel {
  papel: Papel;
  rotulo: string;
  plural: string;
  descricao: string;
  cor: string;
  icone: Icon;
}

const DETALHES: Record<Papel, Omit<DetalhesDoPapel, 'papel' | 'rotulo'>> = {
  SOLICITANTE: {
    plural: 'Solicitantes',
    descricao: 'Abre chamados e acompanha os próprios pedidos.',
    cor: 'teal',
    icone: IconUser,
  },
  TECNICO: {
    plural: 'Técnicos',
    descricao: 'Assume, atende e resolve chamados.',
    cor: 'blue',
    icone: IconHeadset,
  },
  ADMIN: {
    plural: 'Administradores',
    descricao: 'Cuida dos cadastros e dos indicadores.',
    cor: 'roxo',
    icone: IconShieldCheck,
  },
};

export const PAPEIS_DETALHADOS: DetalhesDoPapel[] = PAPEIS.map((papel) => ({
  papel,
  rotulo: ROTULO_PAPEL[papel],
  plural: DETALHES[papel].plural,
  descricao: DETALHES[papel].descricao,
  cor: DETALHES[papel].cor,
  icone: DETALHES[papel].icone,
}));

export function corDoPapel(papel: Papel) {
  return DETALHES[papel].cor;
}
