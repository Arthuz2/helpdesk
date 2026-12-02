import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  assumirChamado,
  confirmarSolucao,
  encaminharChamado,
  reabrirChamado,
  resolverChamado,
  type DadosEncaminharChamado,
} from '../api/chamados';

function useAcaoDoChamado<Dados>(acao: (dados: Dados) => Promise<unknown>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: acao,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['chamados'] }),
  });
}

export function useAssumirChamado() {
  return useAcaoDoChamado(assumirChamado);
}

export function useEncaminharChamado(id: number) {
  return useAcaoDoChamado((dados: DadosEncaminharChamado) => encaminharChamado(id, dados));
}

export function useResolverChamado(id: number) {
  return useAcaoDoChamado((comentario: string) => resolverChamado(id, comentario));
}

export function useConfirmarSolucao(id: number) {
  return useAcaoDoChamado(() => confirmarSolucao(id));
}

export function useReabrirChamado(id: number) {
  return useAcaoDoChamado((comentario: string) => reabrirChamado(id, comentario));
}
