import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { buscarIndicadores } from '../api/dashboard';
import type { Periodo } from '../dominio/dashboard';

export function useDashboard(periodo: Periodo) {
  return useQuery({
    queryKey: ['dashboard', periodo],
    queryFn: () => buscarIndicadores(periodo),
    placeholderData: keepPreviousData,
  });
}
