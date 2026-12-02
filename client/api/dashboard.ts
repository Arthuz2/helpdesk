import type { Indicadores, Periodo } from '../dominio/dashboard';
import { api } from './cliente';

export async function buscarIndicadores(periodo: Periodo) {
  const { data } = await api.get<Indicadores>('/dashboard', { params: periodo });
  return data;
}
