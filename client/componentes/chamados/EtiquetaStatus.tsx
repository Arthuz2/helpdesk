import { Badge } from '@mantine/core';
import { IconCircleCheck, IconCircleDot, IconLock, IconTool } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { ROTULO_STATUS, type StatusChamado } from '../../dominio/chamado';

const APARENCIA: Record<StatusChamado, { cor: string; icone: ReactNode }> = {
  ABERTO: { cor: 'blue', icone: <IconCircleDot size={12} /> },
  EM_ATENDIMENTO: { cor: 'orange', icone: <IconTool size={12} /> },
  RESOLVIDO: { cor: 'teal', icone: <IconCircleCheck size={12} /> },
  FINALIZADO: { cor: 'gray', icone: <IconLock size={12} /> },
};

interface EtiquetaStatusProps {
  status: StatusChamado;
}

export function EtiquetaStatus({ status }: EtiquetaStatusProps) {
  const { cor, icone } = APARENCIA[status];

  return (
    <Badge color={cor} variant="light" leftSection={icone}>
      {ROTULO_STATUS[status]}
    </Badge>
  );
}
