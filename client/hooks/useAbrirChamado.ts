import { useMutation, useQueryClient } from '@tanstack/react-query';
import { abrirChamado } from '../api/chamados';

export function useAbrirChamado() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: abrirChamado,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['chamados'] }),
  });
}
