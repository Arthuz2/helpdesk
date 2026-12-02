import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { SetoresModule } from '../setores/setores.module.js';
import { Tecnico } from './tecnico.entity.js';
import { TecnicosController } from './tecnicos.controller.js';
import { Usuario } from './usuario.entity.js';
import { UsuariosController } from './usuarios.controller.js';
import { UsuariosService } from './usuarios.service.js';

@Module({
  imports: [MikroOrmModule.forFeature([Usuario, Tecnico]), SetoresModule],
  controllers: [UsuariosController, TecnicosController],
  providers: [UsuariosService],
  exports: [UsuariosService],
})
export class UsuariosModule {}
