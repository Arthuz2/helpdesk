import { EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable } from '@nestjs/common';
import { Setor } from './setor.entity.js';

@Injectable()
export class SetoresService {
  constructor(
    @InjectRepository(Setor)
    private readonly setores: EntityRepository<Setor>,
  ) {}

  buscarAtivoPorId(id: number) {
    return this.setores.findOne({ id, ativo: true });
  }
}
