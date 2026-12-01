import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { Setor } from './setor.entity.js';
import { SetoresController } from './setores.controller.js';
import { SetoresService } from './setores.service.js';

@Module({
  imports: [MikroOrmModule.forFeature([Setor])],
  controllers: [SetoresController],
  providers: [SetoresService],
  exports: [SetoresService],
})
export class SetoresModule {}
