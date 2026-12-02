import { useQuery } from '@tanstack/react-query';
import { listarAtivas } from '../api/categorias';

export const CHAVE_CATEGORIAS = 'categorias';

export function useCategoriasAtivas() {
  return useQuery({ queryKey: [CHAVE_CATEGORIAS, 'ativas'], queryFn: listarAtivas });
}
