import { useQuery } from '@tanstack/react-query';
import { listarAtivos } from '../api/setores';

export const CHAVE_SETORES = 'setores';

export function useSetoresAtivos() {
  return useQuery({ queryKey: [CHAVE_SETORES, 'ativos'], queryFn: listarAtivos });
}
