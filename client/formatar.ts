import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function formatarDataHora(data: string) {
  return format(parseISO(data), 'dd/MM/yyyy HH:mm');
}

export function formatarTempoRelativo(data: string) {
  return formatDistanceToNow(parseISO(data), { locale: ptBR, addSuffix: true });
}

export function formatarNumeroChamado(id: number) {
  return `#${String(id).padStart(6, '0')}`;
}
