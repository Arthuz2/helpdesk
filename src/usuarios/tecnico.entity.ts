import { Entity, OneToOne, PrimaryKey } from '@mikro-orm/decorators/legacy';
import { Usuario } from './usuario.entity.js';

@Entity({ tableName: 'tecnico' })
export class Tecnico {
  @PrimaryKey({ type: 'integer' })
  id: number;

  @OneToOne(() => Usuario, { owner: true })
  usuario: Usuario;
}
