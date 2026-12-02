import type { Tecnico } from '../dominio/chamado';
import { api } from './cliente';

export async function listarTecnicos() {
  const { data } = await api.get<Tecnico[]>('/tecnicos');
  return data;
}
