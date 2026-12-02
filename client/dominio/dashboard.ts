import type { StatusChamado } from './chamado';

export interface Periodo {
  de?: string;
  ate?: string;
}

export interface TotalPorItem {
  id: number;
  nome: string;
  total: number;
}

export interface TotalPorDia {
  dia: string;
  total: number;
}

export interface Indicadores {
  total: number;
  porStatus: Record<StatusChamado, number>;
  porSetor: TotalPorItem[];
  porCategoria: TotalPorItem[];
  porTecnico: TotalPorItem[];
  porDia: TotalPorDia[];
  tempoMedioEmHoras: number | null;
}
