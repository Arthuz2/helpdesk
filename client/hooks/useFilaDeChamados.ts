import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { assumirChamado, listarAtendendo, listarFila } from '../api/chamados';

const ATUALIZAR_A_CADA = 30_000;

export function useFila() {
  return useQuery({
    queryKey: ['chamados', 'fila'],
    queryFn: listarFila,
    refetchInterval: ATUALIZAR_A_CADA,
  });
}

export function useAtendendo(ehTecnico: boolean) {
  return useQuery({
    queryKey: ['chamados', 'atendendo'],
    queryFn: listarAtendendo,
    enabled: ehTecnico,
  });
}

export function useAssumirChamado() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: assumirChamado,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['chamados'] }),
  });
}
