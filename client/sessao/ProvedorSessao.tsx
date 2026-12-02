import { useQuery, useQueryClient } from '@tanstack/react-query';
import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { buscarUsuarioLogado, type DadosLogin, login } from '../api/auth';
import { ouvirSessaoExpirada, tokenArmazenado } from '../api/cliente';
import { type Sessao, SessaoContexto } from './contexto';

const CHAVE_SESSAO = ['sessao'];

interface ProvedorSessaoProps {
  children: ReactNode;
}

export function ProvedorSessao({ children }: ProvedorSessaoProps) {
  const queryClient = useQueryClient();
  const [temToken, setTemToken] = useState(() => tokenArmazenado.ler() !== null);
  const [expirou, setExpirou] = useState(false);

  const { data, isPending, error, refetch } = useQuery({
    queryKey: CHAVE_SESSAO,
    queryFn: buscarUsuarioLogado,
    enabled: temToken,
    staleTime: Infinity,
  });

  const encerrar = useCallback(
    (porExpiracao: boolean) => {
      tokenArmazenado.apagar();
      queryClient.clear();
      setTemToken(false);
      setExpirou(porExpiracao);
    },
    [queryClient],
  );

  useEffect(() => ouvirSessaoExpirada(() => encerrar(true)), [encerrar]);

  const entrar = useCallback(
    async (dados: DadosLogin) => {
      const resposta = await login(dados);
      tokenArmazenado.salvar(resposta.accessToken);
      queryClient.clear();
      queryClient.setQueryData(CHAVE_SESSAO, resposta.usuario);
      setExpirou(false);
      setTemToken(true);
      return resposta.usuario;
    },
    [queryClient],
  );

  const sair = useCallback(() => encerrar(false), [encerrar]);

  const tentarDeNovo = useCallback(() => void refetch(), [refetch]);

  const sessao = useMemo<Sessao>(
    () => ({
      usuario: temToken ? (data ?? null) : null,
      carregando: temToken && isPending,
      erro: temToken ? error : null,
      expirou,
      entrar,
      sair,
      tentarDeNovo,
    }),
    [temToken, data, isPending, error, expirou, entrar, sair, tentarDeNovo],
  );

  return <SessaoContexto value={sessao}>{children}</SessaoContexto>;
}
