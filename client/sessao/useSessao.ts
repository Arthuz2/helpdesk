import { useContext } from 'react';
import { SessaoContexto } from './contexto';

export function useSessao() {
  const sessao = useContext(SessaoContexto);
  if (!sessao) {
    throw new Error('useSessao precisa estar dentro do ProvedorSessao');
  }

  return sessao;
}
