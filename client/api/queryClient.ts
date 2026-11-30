import { QueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

const MAXIMO_DE_TENTATIVAS = 2;

function deveTentarDeNovo(tentativas: number, erro: Error) {
  const status = isAxiosError(erro) ? erro.response?.status : undefined;

  if (status && status < 500) {
    return false;
  }

  return tentativas < MAXIMO_DE_TENTATIVAS;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: deveTentarDeNovo },
  },
});
