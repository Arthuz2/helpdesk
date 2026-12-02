import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as setores from '../api/setores';
import type { DadosSetor } from '../api/setores';

const CHAVE_SETORES = ['setores'];

export function useSetoresAtivos() {
  return useQuery({ queryKey: [...CHAVE_SETORES, 'ativos'], queryFn: setores.listarAtivos });
}

export function useTodosSetores() {
  return useQuery({ queryKey: [...CHAVE_SETORES, 'todos'], queryFn: setores.listarTodos });
}

function useAtualizarListaDepois<T>(acao: (valor: T) => Promise<unknown>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: acao,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CHAVE_SETORES }),
  });
}

export function useCriarSetor() {
  return useAtualizarListaDepois(setores.criar);
}

export function useAtualizarSetor() {
  return useAtualizarListaDepois(({ id, dados }: { id: number; dados: DadosSetor }) =>
    setores.atualizar(id, dados),
  );
}

export function useDesativarSetor() {
  return useAtualizarListaDepois(setores.desativar);
}

export function useReativarSetor() {
  return useAtualizarListaDepois(setores.reativar);
}
