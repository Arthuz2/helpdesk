import type { Opt } from '@mikro-orm/core';
import { Entity, Enum, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { Papel } from '../comum/papel.enum.js';
import { Setor } from '../setores/setor.entity.js';

@Entity({ tableName: 'usuario' })
export class Usuario {
  @PrimaryKey({ type: 'integer' })
  id: number;

  @Property({ type: 'string', length: 120 })
  nome: string;

  @Property({ type: 'string', length: 160, unique: true })
  email: string;

  @Property({ type: 'string', hidden: true })
  senha: string;

  @Enum({ items: () => Papel })
  papel: Papel;

  @ManyToOne(() => Setor)
  setor: Setor;

  @Property({ type: 'boolean' })
  ativo: boolean & Opt = true;
}
