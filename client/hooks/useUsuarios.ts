import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as usuarios from '../api/usuarios';
import type { DadosUsuario } from '../api/usuarios';
import { useAcaoDeCadastro } from './useAcaoDeCadastro';

const CHAVE = 'usuarios';

export function useUsuarios() {
  return useQuery({ queryKey: [CHAVE], queryFn: usuarios.listar });
}

export function useCriarUsuario() {
  return useAcaoDeCadastro(CHAVE, usuarios.criar);
}

export function useAtualizarUsuario() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, dados }: { id: number; dados: Partial<DadosUsuario> }) =>
      usuarios.atualizar(id, dados),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: [CHAVE] }),
        queryClient.invalidateQueries({ queryKey: ['sessao'] }),
      ]),
  });
}

export function useDesativarUsuario() {
  return useAcaoDeCadastro(CHAVE, usuarios.desativar);
}

export function useReativarUsuario() {
  return useAcaoDeCadastro(CHAVE, usuarios.reativar);
}
