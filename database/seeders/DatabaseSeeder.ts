import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { AdministradorSeeder } from './AdministradorSeeder.js';
import { CategoriaSeeder } from './CategoriaSeeder.js';

export class DatabaseSeeder extends Seeder {
  run(em: EntityManager): Promise<void> {
    return this.call(em, [AdministradorSeeder, CategoriaSeeder]);
  }
}
