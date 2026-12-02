import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { type FiltrosDaPesquisa, pesquisarChamados } from '../api/chamados';

export function usePesquisaChamados(filtros: FiltrosDaPesquisa) {
  return useQuery({
    queryKey: ['chamados', 'pesquisa', filtros],
    queryFn: () => pesquisarChamados(filtros),
    placeholderData: keepPreviousData,
  });
}
