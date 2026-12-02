import { EntityRepository } from '@mikro-orm/mysql';
import type { Chamado } from './chamado.entity.js';
import type { HistoricoChamado } from './historico-chamado.entity.js';

export class ChamadoRepository extends EntityRepository<Chamado> {
  async salvarComHistorico(chamado: Chamado, historico: HistoricoChamado) {
    await this.em.persist([chamado, historico]).flush();

    return chamado;
  }
}
