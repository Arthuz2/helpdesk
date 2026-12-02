import { Badge } from '@mantine/core';
import { ROTULO_STATUS, type StatusChamado } from '../../dominio/chamado';
import { APARENCIA_DO_STATUS } from './aparenciaDoStatus';

interface EtiquetaStatusProps {
  status: StatusChamado;
}

export function EtiquetaStatus({ status }: EtiquetaStatusProps) {
  const { cor, Icone } = APARENCIA_DO_STATUS[status];

  return (
    <Badge color={cor} variant="light" leftSection={<Icone size={12} />}>
      {ROTULO_STATUS[status]}
    </Badge>
  );
}
