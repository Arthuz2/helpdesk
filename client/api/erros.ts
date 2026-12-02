import { isAxiosError } from 'axios';

const MENSAGEM_PADRAO = 'Não foi possível concluir a ação. Tente novamente.';
const MENSAGEM_SEM_CONEXAO = 'Não foi possível falar com o servidor. Confira sua conexão.';

export function mensagemDoErro(erro: unknown) {
  if (!isAxiosError<{ message?: string | string[] }>(erro)) {
    return MENSAGEM_PADRAO;
  }
  if (!erro.response) {
    return MENSAGEM_SEM_CONEXAO;
  }

  const mensagem = erro.response.data?.message;
  if (Array.isArray(mensagem)) {
    return mensagem.join('\n');
  }

  return mensagem || MENSAGEM_PADRAO;
}

export function statusDoErro(erro: unknown) {
  return isAxiosError(erro) ? erro.response?.status : undefined;
}
