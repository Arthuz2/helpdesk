import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { idSchema } from '../comum/id.schema.js';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { type AtualizarSetorDto, atualizarSetorSchema } from './dto/atualizar-setor.dto.js';
import { type CriarSetorDto, criarSetorSchema } from './dto/criar-setor.dto.js';
import { SetoresService } from './setores.service.js';

@ApiTags('setores')
@Controller('setores')
export class SetoresController {
  constructor(private readonly setoresService: SetoresService) {}

  @Get()
  listarSetoresAtivosAction() {
    return this.setoresService.listarAtivos();
  }

  @Get('todos')
  @Perfis(Papel.ADMIN)
  listarTodosSetoresAction() {
    return this.setoresService.listarTodos();
  }

  @Post()
  @Perfis(Papel.ADMIN)
  criarSetorAction(
    @Body({ schema: criarSetorSchema })
    dados: CriarSetorDto,
  ) {
    return this.setoresService.criar(dados);
  }

  @Patch(':id')
  @Perfis(Papel.ADMIN)
  atualizarSetorAction(
    @Param('id', { schema: idSchema })
    id: number,

    @Body({ schema: atualizarSetorSchema })
    dados: AtualizarSetorDto,
  ) {
    return this.setoresService.atualizar(id, dados);
  }

  @Patch(':id/desativar')
  @Perfis(Papel.ADMIN)
  desativarSetorAction(
    @Param('id', { schema: idSchema })
    id: number,
  ) {
    return this.setoresService.desativar(id);
  }

  @Patch(':id/reativar')
  @Perfis(Papel.ADMIN)
  reativarSetorAction(
    @Param('id', { schema: idSchema })
    id: number,
  ) {
    return this.setoresService.reativar(id);
  }
}
