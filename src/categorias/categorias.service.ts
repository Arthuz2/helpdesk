import { EntityManager, EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Categoria } from './categoria.entity.js';
import type { AtualizarCategoriaDto } from './dto/atualizar-categoria.dto.js';
import type { CriarCategoriaDto } from './dto/criar-categoria.dto.js';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categorias: EntityRepository<Categoria>,
    private readonly em: EntityManager,
  ) {}

  listarAtivas() {
    return this.categorias.find({ ativo: true }, { orderBy: { nome: 'ASC' } });
  }

  listarTodas() {
    return this.categorias.find({}, { orderBy: { nome: 'ASC' } });
  }

  async buscarPorId(id: number) {
    const categoria = await this.categorias.findOne(id);
    if (!categoria) {
      throw new NotFoundException('Categoria não encontrada');
    }

    return categoria;
  }

  buscarAtivaPorId(id: number) {
    return this.categorias.findOne({ id, ativo: true });
  }

  async criar(dados: CriarCategoriaDto) {
    await this.garantirNomeDisponivel(dados.nome);

    const categoria = this.em.create(Categoria, { nome: dados.nome });
    await this.em.flush();

    return categoria;
  }

  async atualizar(id: number, dados: AtualizarCategoriaDto) {
    const categoria = await this.buscarPorId(id);

    if (dados.nome !== undefined && dados.nome !== categoria.nome) {
      await this.garantirNomeDisponivel(dados.nome);
      categoria.nome = dados.nome;
    }
    await this.em.flush();

    return categoria;
  }

  desativar(id: number) {
    return this.mudarAtivo(id, false);
  }

  reativar(id: number) {
    return this.mudarAtivo(id, true);
  }

  private async mudarAtivo(id: number, ativo: boolean) {
    const categoria = await this.buscarPorId(id);
    categoria.ativo = ativo;

    await this.em.flush();

    return categoria;
  }

  private async garantirNomeDisponivel(nome: string) {
    if (await this.categorias.findOne({ nome })) {
      throw new ConflictException('Já existe uma categoria com este nome');
    }
  }
}
