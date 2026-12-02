import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useAcaoDeCadastro<Variaveis, Resposta>(
  chave: string,
  acao: (variaveis: Variaveis) => Promise<Resposta>,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: acao,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [chave] }),
  });
}
