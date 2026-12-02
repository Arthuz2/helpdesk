import { Badge } from '@mantine/core';
import { IconArrowDown, IconArrowUp, IconEqual } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { type Prioridade, ROTULO_PRIORIDADE } from '../../dominio/chamado';

const APARENCIA: Record<Prioridade, { cor: string; icone: ReactNode }> = {
  BAIXA: { cor: 'gray', icone: <IconArrowDown size={12} /> },
  MEDIA: { cor: 'yellow', icone: <IconEqual size={12} /> },
  ALTA: { cor: 'red', icone: <IconArrowUp size={12} /> },
};

interface EtiquetaPrioridadeProps {
  prioridade: Prioridade;
}

export function EtiquetaPrioridade({ prioridade }: EtiquetaPrioridadeProps) {
  const { cor, icone } = APARENCIA[prioridade];

  return (
    <Badge color={cor} variant="outline" leftSection={icone}>
      {ROTULO_PRIORIDADE[prioridade]}
    </Badge>
  );
}
