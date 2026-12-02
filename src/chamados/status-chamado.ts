import { ConflictException } from '@nestjs/common';

export enum StatusChamado {
  ABERTO = 'ABERTO',
  EM_ATENDIMENTO = 'EM_ATENDIMENTO',
  RESOLVIDO = 'RESOLVIDO',
  FINALIZADO = 'FINALIZADO',
}

export const TRANSICOES: Record<StatusChamado, StatusChamado[]> = {
  [StatusChamado.ABERTO]: [StatusChamado.EM_ATENDIMENTO],
  [StatusChamado.EM_ATENDIMENTO]: [StatusChamado.RESOLVIDO],
  [StatusChamado.RESOLVIDO]: [StatusChamado.FINALIZADO, StatusChamado.EM_ATENDIMENTO],
  [StatusChamado.FINALIZADO]: [],
};

export class TransicaoInvalidaError extends ConflictException {
  constructor(atual: StatusChamado, novo: StatusChamado) {
    super(`Não é possível mudar de ${atual} para ${novo}`);
  }
}
