import type { Opt } from '@mikro-orm/core';
import { Entity, Enum, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { Usuario } from '../usuarios/usuario.entity.js';
import { Chamado } from './chamado.entity.js';
import { StatusChamado } from './status-chamado.js';

@Entity({ tableName: 'historico_chamado' })
export class HistoricoChamado {
  @PrimaryKey({ type: 'integer' })
  id: number;

  @ManyToOne(() => Chamado)
  chamado: Chamado;

  @ManyToOne(() => Usuario)
  usuario: Usuario;

  @Enum({ items: () => StatusChamado, nullable: true })
  statusAnterior: StatusChamado | null;

  @Enum({ items: () => StatusChamado })
  statusNovo: StatusChamado;

  @Property({ type: 'text', nullable: true })
  comentario: string | null = null;

  @Property({ type: 'datetime' })
  criadoEm: Date & Opt = new Date();

  constructor(
    chamado: Chamado,
    usuario: Usuario,
    statusAnterior: StatusChamado | null,
    statusNovo: StatusChamado,
    comentario: string | null = null,
  ) {
    this.chamado = chamado;
    this.usuario = usuario;
    this.statusAnterior = statusAnterior;
    this.statusNovo = statusNovo;
    this.comentario = comentario;
  }
}
