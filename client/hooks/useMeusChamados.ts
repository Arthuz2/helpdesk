import { useQuery } from '@tanstack/react-query';
import { listarMeus } from '../api/chamados';

export function useMeusChamados() {
  return useQuery({ queryKey: ['chamados', 'meus'], queryFn: listarMeus });
}
