import { EntityRepositoryType, type Opt, OptionalProps } from '@mikro-orm/core';
import { Entity, Enum, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';
import { Categoria } from '../categorias/categoria.entity.js';
import { Tecnico } from '../usuarios/tecnico.entity.js';
import { Usuario } from '../usuarios/usuario.entity.js';
import { ChamadoRepository } from './chamado.repository.js';
import { Prioridade } from './prioridade.enum.js';
import { StatusChamado, TRANSICOES, TransicaoInvalidaError } from './status-chamado.js';

@Entity({ tableName: 'chamado', repository: () => ChamadoRepository })
export class Chamado {
  [EntityRepositoryType]?: ChamadoRepository;
  [OptionalProps]?: 'status';

  @PrimaryKey({ type: 'integer' })
  id: number;

  @Property({ type: 'string', length: 120 })
  titulo: string;

  @Property({ type: 'text' })
  descricao: string;

  @Enum({ items: () => Prioridade })
  prioridade: Prioridade;

  @ManyToOne(() => Usuario)
  solicitante: Usuario;

  @ManyToOne(() => Tecnico, { nullable: true })
  tecnico: Tecnico | null = null;

  @ManyToOne(() => Categoria)
  categoria: Categoria;

  @Enum({ items: () => StatusChamado, accessor: 'status' })
  private statusAtual: StatusChamado = StatusChamado.ABERTO;

  @Property({ type: 'datetime' })
  abertoEm: Date & Opt = new Date();

  @Property({ type: 'datetime', nullable: true })
  finalizadoEm: Date | null = null;

  get status(): StatusChamado {
    return this.statusAtual;
  }

  mudarStatus(novo: StatusChamado) {
    if (!TRANSICOES[this.statusAtual].includes(novo)) {
      throw new TransicaoInvalidaError(this.statusAtual, novo);
    }

    this.statusAtual = novo;

    if (novo === StatusChamado.FINALIZADO) {
      this.finalizadoEm = new Date();
    }
  }
}
