import axios from 'axios';

const CHAVE_TOKEN = 'helpdesk.token';

export const tokenArmazenado = {
  ler: () => localStorage.getItem(CHAVE_TOKEN),
  salvar: (token: string) => localStorage.setItem(CHAVE_TOKEN, token),
  apagar: () => localStorage.removeItem(CHAVE_TOKEN),
};

export const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = tokenArmazenado.ler();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
