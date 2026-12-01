import { EntityRepository } from '@mikro-orm/mysql';
import type { Setor } from './setor.entity.js';

export class SetorRepository extends EntityRepository<Setor> {
  async salvar(setor: Setor) {
    await this.em.persist(setor).flush();

    return setor;
  }
}
