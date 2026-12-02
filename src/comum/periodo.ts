import { env } from '../config/env.js';

const UM_DIA = 24 * 60 * 60 * 1000;

export interface Periodo {
  de?: string;
  ate?: string;
}

export function deslocamentoDoFuso(data = new Date()) {
  const nome = new Intl.DateTimeFormat('en-US', {
    timeZone: env.FUSO_HORARIO,
    timeZoneName: 'longOffset',
  })
    .formatToParts(data)
    .find(({ type }) => type === 'timeZoneName')?.value;

  return nome === 'GMT' || !nome ? '+00:00' : nome.replace('GMT', '');
}

function meiaNoite(dia: string) {
  const aproximada = new Date(`${dia}T12:00:00Z`);
  return new Date(`${dia}T00:00:00${deslocamentoDoFuso(aproximada)}`);
}

export function inicioDoDia(dia: string) {
  return meiaNoite(dia);
}

export function inicioDoDiaSeguinte(dia: string) {
  const seguinte = new Date(`${dia}T12:00:00Z`);
  seguinte.setUTCDate(seguinte.getUTCDate() + 1);

  return meiaNoite(seguinte.toISOString().slice(0, 10));
}

export function intervaloDoPeriodo({ de, ate }: Periodo) {
  return {
    ...(de && { $gte: inicioDoDia(de) }),
    ...(ate && { $lt: inicioDoDiaSeguinte(ate) }),
  };
}

export function diaNoFuso(data: Date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: env.FUSO_HORARIO }).format(data);
}

export function diasEntre(de: string, ate: string) {
  const dias: string[] = [];
  const fim = Date.parse(`${ate}T12:00:00Z`);

  for (let instante = Date.parse(`${de}T12:00:00Z`); instante <= fim; instante += UM_DIA) {
    dias.push(new Date(instante).toISOString().slice(0, 10));
  }

  return dias;
}
