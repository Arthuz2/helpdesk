import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Categoria } from '../../src/categorias/categoria.entity.js';

const CATEGORIAS = ['Hardware', 'Software', 'Rede'];

export class CategoriaSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    for (const nome of CATEGORIAS) {
      if (await em.findOne(Categoria, { nome })) continue;
      em.create(Categoria, { nome });
    }
  }
}
