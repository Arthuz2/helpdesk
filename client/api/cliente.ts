import axios, { isAxiosError } from 'axios';

const CHAVE_TOKEN = 'helpdesk.token';
const ROTA_LOGIN = '/auth/login';

export const tokenArmazenado = {
  ler: () => localStorage.getItem(CHAVE_TOKEN),
  salvar: (token: string) => localStorage.setItem(CHAVE_TOKEN, token),
  apagar: () => localStorage.removeItem(CHAVE_TOKEN),
};

type AoExpirarSessao = () => void;

const ouvintesDeSessaoExpirada = new Set<AoExpirarSessao>();

export function ouvirSessaoExpirada(aoExpirar: AoExpirarSessao) {
  ouvintesDeSessaoExpirada.add(aoExpirar);

  return () => {
    ouvintesDeSessaoExpirada.delete(aoExpirar);
  };
}

function cabecalhoDeAutorizacao() {
  const token = tokenArmazenado.ler();
  return token ? `Bearer ${token}` : undefined;
}

export const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const autorizacao = cabecalhoDeAutorizacao();
  if (autorizacao) config.headers.Authorization = autorizacao;
  return config;
});

api.interceptors.response.use(undefined, (erro: unknown) => {
  if (isAxiosError(erro) && erro.response?.status === 401 && erro.config?.url !== ROTA_LOGIN) {
    const usouTokenAtual = erro.config?.headers.Authorization === cabecalhoDeAutorizacao();

    if (usouTokenAtual) {
      tokenArmazenado.apagar();
      ouvintesDeSessaoExpirada.forEach((aoExpirar) => aoExpirar());
    }
  }

  return Promise.reject(erro);
});
