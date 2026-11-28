import type { Opt } from '@mikro-orm/core';
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';

@Entity({ tableName: 'setor' })
export class Setor {
  @PrimaryKey({ type: 'integer' })
  id: number;

  @Property({ type: 'string', length: 80, unique: true })
  nome: string;

  @Property({ type: 'boolean' })
  ativo: boolean & Opt = true;
}
