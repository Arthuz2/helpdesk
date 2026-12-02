import type { Setor } from './setor';

export const PAPEIS = ['SOLICITANTE', 'TECNICO', 'ADMIN'] as const;

export type Papel = (typeof PAPEIS)[number];

export const ROTULO_PAPEL: Record<Papel, string> = {
  SOLICITANTE: 'Solicitante',
  TECNICO: 'Técnico',
  ADMIN: 'Administrador',
};

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  papel: Papel;
  setor: Setor;
  ativo: boolean;
}
