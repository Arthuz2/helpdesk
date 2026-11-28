import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { PasswordHasher } from '@nestjs/authentication';
import { Papel } from '../../src/comum/papel.enum.js';
import { env } from '../../src/config/env.js';
import { Setor } from '../../src/setores/setor.entity.js';
import { Usuario } from '../../src/usuarios/usuario.entity.js';

export class AdministradorSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    if (await em.count(Usuario, { papel: Papel.ADMIN })) return;

    const setorTi = (await em.findOne(Setor, { nome: 'TI' })) ?? em.create(Setor, { nome: 'TI' });

    em.create(Usuario, {
      nome: 'Administrador',
      email: env.SEED_ADMIN_EMAIL,
      senha: await new PasswordHasher().hash(env.SEED_ADMIN_SENHA),
      papel: Papel.ADMIN,
      setor: setorTi,
    });
  }
}
