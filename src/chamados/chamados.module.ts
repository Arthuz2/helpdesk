import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { CategoriasModule } from '../categorias/categorias.module.js';
import { UsuariosModule } from '../usuarios/usuarios.module.js';
import { Chamado } from './chamado.entity.js';
import { ChamadosController } from './chamados.controller.js';
import { ChamadosService } from './chamados.service.js';
import { HistoricoChamado } from './historico-chamado.entity.js';

@Module({
  imports: [
    MikroOrmModule.forFeature([Chamado, HistoricoChamado]),
    UsuariosModule,
    CategoriasModule,
  ],
  controllers: [ChamadosController],
  providers: [ChamadosService],
  exports: [ChamadosService],
})
export class ChamadosModule {}
