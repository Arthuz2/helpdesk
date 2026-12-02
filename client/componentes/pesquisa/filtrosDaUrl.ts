import type { FiltrosDaPesquisa } from '../../api/chamados';
import { PRIORIDADES, STATUS_CHAMADO } from '../../dominio/chamado';

const DIA = /^\d{4}-\d{2}-\d{2}$/;

function texto(valor: string | null) {
  return valor?.trim() || undefined;
}

function id(valor: string | null) {
  const numero = Number(valor);
  return Number.isInteger(numero) && numero > 0 ? numero : undefined;
}

function dia(valor: string | null) {
  return valor && DIA.test(valor) ? valor : undefined;
}

function opcao<T extends string>(opcoes: readonly T[], valor: string | null) {
  return opcoes.find((item) => item === valor);
}

export function lerFiltros(parametros: URLSearchParams): FiltrosDaPesquisa {
  return {
    texto: texto(parametros.get('texto')),
    status: opcao(STATUS_CHAMADO, parametros.get('status')),
    prioridade: opcao(PRIORIDADES, parametros.get('prioridade')),
    categoriaId: id(parametros.get('categoriaId')),
    setorId: id(parametros.get('setorId')),
    tecnicoId: id(parametros.get('tecnicoId')),
    abertoDe: dia(parametros.get('abertoDe')),
    abertoAte: dia(parametros.get('abertoAte')),
    pagina: id(parametros.get('pagina')),
  };
}

export function paraParametros(filtros: object) {
  const parametros = new URLSearchParams();

  for (const [chave, valor] of Object.entries(filtros)) {
    if ((typeof valor === 'string' && valor !== '') || typeof valor === 'number') {
      parametros.set(chave, String(valor));
    }
  }

  return parametros;
}

export function semPagina({ pagina: _pagina, ...filtros }: FiltrosDaPesquisa) {
  return filtros;
}

export function temFiltro(filtros: FiltrosDaPesquisa) {
  return Object.values(semPagina(filtros)).some((valor) => valor !== undefined);
}
