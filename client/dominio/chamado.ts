export const STATUS_CHAMADO = ['ABERTO', 'EM_ATENDIMENTO', 'RESOLVIDO', 'FINALIZADO'] as const;

export type StatusChamado = (typeof STATUS_CHAMADO)[number];

export const PRIORIDADES = ['BAIXA', 'MEDIA', 'ALTA'] as const;

export type Prioridade = (typeof PRIORIDADES)[number];

export const ROTULO_STATUS: Record<StatusChamado, string> = {
  ABERTO: 'Aberto',
  EM_ATENDIMENTO: 'Em atendimento',
  RESOLVIDO: 'Resolvido',
  FINALIZADO: 'Finalizado',
};

export const ROTULO_PRIORIDADE: Record<Prioridade, string> = {
  BAIXA: 'Baixa',
  MEDIA: 'Média',
  ALTA: 'Alta',
};
