import { type Icon, IconCircleCheck, IconCircleDot, IconLock, IconTool } from '@tabler/icons-react';
import type { StatusChamado } from '../../dominio/chamado';

export const APARENCIA_DO_STATUS: Record<StatusChamado, { cor: string; Icone: Icon }> = {
  ABERTO: { cor: 'blue', Icone: IconCircleDot },
  EM_ATENDIMENTO: { cor: 'orange', Icone: IconTool },
  RESOLVIDO: { cor: 'teal', Icone: IconCircleCheck },
  FINALIZADO: { cor: 'gray', Icone: IconLock },
};
