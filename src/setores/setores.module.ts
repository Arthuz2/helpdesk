import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { Setor } from './setor.entity.js';
import { SetoresService } from './setores.service.js';

@Module({
  imports: [MikroOrmModule.forFeature([Setor])],
  providers: [SetoresService],
  exports: [SetoresService],
})
export class SetoresModule {}
