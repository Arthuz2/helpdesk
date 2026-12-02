import { useQuery } from '@tanstack/react-query';
import { listarTecnicos } from '../api/tecnicos';

export function useTecnicos(habilitado: boolean) {
  return useQuery({
    queryKey: ['tecnicos'],
    queryFn: listarTecnicos,
    enabled: habilitado,
  });
}
