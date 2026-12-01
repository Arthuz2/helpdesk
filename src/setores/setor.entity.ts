import { EntityRepositoryType, type Opt } from '@mikro-orm/core';
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { SetorRepository } from './setor.repository.js';

@Entity({ tableName: 'setor', repository: () => SetorRepository })
export class Setor {
  [EntityRepositoryType]?: SetorRepository;

  @PrimaryKey({ type: 'integer' })
  id: number;

  @Property({ type: 'string', length: 80, unique: true })
  nome: string;

  @Property({ type: 'boolean' })
  ativo: boolean & Opt = true;
}
