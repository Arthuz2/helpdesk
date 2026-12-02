import { useQuery } from '@tanstack/react-query';
import { buscarChamado } from '../api/chamados';

export function useChamado(id: number) {
  return useQuery({
    queryKey: ['chamados', id],
    queryFn: () => buscarChamado(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}
