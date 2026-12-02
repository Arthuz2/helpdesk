import { EntityRepository } from '@mikro-orm/mysql';
import {
  deslocamentoDoFuso,
  inicioDoDia,
  inicioDoDiaSeguinte,
  type Periodo,
} from '../comum/periodo.js';
import type { Chamado } from './chamado.entity.js';
import type { HistoricoChamado } from './historico-chamado.entity.js';
import { StatusChamado } from './status-chamado.js';

export interface TotalPorItem {
  id: number;
  nome: string;
  total: number;
}

type Contagem = number | string;

export interface TotalPorDia {
  dia: string;
  total: number;
}

function paraUtc(data: Date) {
  return data.toISOString().slice(0, 19).replace('T', ' ');
}

function filtroDoPeriodo({ de, ate }: Periodo, condicoesExtras: string[] = []) {
  const condicoes = [...condicoesExtras];
  const parametros: string[] = [];

  if (de) {
    condicoes.push('c.aberto_em >= ?');
    parametros.push(paraUtc(inicioDoDia(de)));
  }
  if (ate) {
    condicoes.push('c.aberto_em < ?');
    parametros.push(paraUtc(inicioDoDiaSeguinte(ate)));
  }

  const where = condicoes.length > 0 ? `WHERE ${condicoes.join(' AND ')}` : '';

  return { where, parametros };
}

export class ChamadoRepository extends EntityRepository<Chamado> {
  async salvarComHistorico(chamado: Chamado, historico: HistoricoChamado) {
    await this.em.persist([chamado, historico]).flush();

    return chamado;
  }

  async contarPorStatus(periodo: Periodo) {
    const { where, parametros } = filtroDoPeriodo(periodo);
    const linhas = await this.em.execute<{ status: StatusChamado; total: Contagem }[]>(
      `SELECT c.status AS status, COUNT(*) AS total FROM chamado c ${where} GROUP BY c.status`,
      parametros,
    );

    const totais: Record<StatusChamado, number> = {
      [StatusChamado.ABERTO]: 0,
      [StatusChamado.EM_ATENDIMENTO]: 0,
      [StatusChamado.RESOLVIDO]: 0,
      [StatusChamado.FINALIZADO]: 0,
    };
    for (const { status, total } of linhas) {
      totais[status] = Number(total);
    }

    return totais;
  }

  contarPorSetor(periodo: Periodo) {
    const { where, parametros } = filtroDoPeriodo(periodo);

    return this.contarAgrupado(
      `SELECT s.id AS id, s.nome AS nome, COUNT(*) AS total
       FROM chamado c
       JOIN usuario u ON u.id = c.solicitante_id
       JOIN setor s ON s.id = u.setor_id
       ${where}
       GROUP BY s.id, s.nome`,
      parametros,
    );
  }

  contarPorCategoria(periodo: Periodo) {
    const { where, parametros } = filtroDoPeriodo(periodo);

    return this.contarAgrupado(
      `SELECT cat.id AS id, cat.nome AS nome, COUNT(*) AS total
       FROM chamado c
       JOIN categoria cat ON cat.id = c.categoria_id
       ${where}
       GROUP BY cat.id, cat.nome`,
      parametros,
    );
  }

  contarPorTecnico(periodo: Periodo) {
    const { where, parametros } = filtroDoPeriodo(periodo);

    return this.contarAgrupado(
      `SELECT t.id AS id, u.nome AS nome, COUNT(*) AS total
       FROM chamado c
       JOIN tecnico t ON t.id = c.tecnico_id
       JOIN usuario u ON u.id = t.usuario_id
       ${where}
       GROUP BY t.id, u.nome`,
      parametros,
    );
  }

  async contarPorDia(periodo: Periodo): Promise<TotalPorDia[]> {
    const { where, parametros } = filtroDoPeriodo(periodo);
    const linhas = await this.em.execute<{ dia: string; total: Contagem }[]>(
      `SELECT DATE_FORMAT(CONVERT_TZ(c.aberto_em, '+00:00', ?), '%Y-%m-%d') AS dia, COUNT(*) AS total
       FROM chamado c
       ${where}
       GROUP BY dia
       ORDER BY dia`,
      [deslocamentoDoFuso(), ...parametros],
    );

    return linhas.map(({ dia, total }) => ({ dia, total: Number(total) }));
  }

  async tempoMedioEmHoras(periodo: Periodo) {
    const { where, parametros } = filtroDoPeriodo(periodo, [
      `c.status = '${StatusChamado.FINALIZADO}'`,
      'c.finalizado_em IS NOT NULL',
    ]);
    const [linha] = await this.em.execute<{ horas: number | string | null }[]>(
      `SELECT AVG(TIMESTAMPDIFF(SECOND, c.aberto_em, c.finalizado_em)) / 3600 AS horas
       FROM chamado c
       ${where}`,
      parametros,
    );

    return linha?.horas === null || linha?.horas === undefined
      ? null
      : Math.round(Number(linha.horas) * 10) / 10;
  }

  private async contarAgrupado(consulta: string, parametros: string[]): Promise<TotalPorItem[]> {
    const linhas = await this.em.execute<{ id: number; nome: string; total: Contagem }[]>(
      `${consulta} ORDER BY total DESC, nome ASC`,
      parametros,
    );

    return linhas.map(({ id, nome, total }) => ({ id, nome, total: Number(total) }));
  }
}
