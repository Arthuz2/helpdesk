import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { idSchema } from '../comum/id.schema.js';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { CategoriasService } from './categorias.service.js';
import {
  type AtualizarCategoriaDto,
  atualizarCategoriaSchema,
} from './dto/atualizar-categoria.dto.js';
import { type CriarCategoriaDto, criarCategoriaSchema } from './dto/criar-categoria.dto.js';

@ApiTags('categorias')
@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Get()
  listarCategoriasAction() {
    return this.categoriasService.listarAtivas();
  }

  @Get('todas')
  @Perfis(Papel.ADMIN)
  listarTodasCategoriasAction() {
    return this.categoriasService.listarTodas();
  }

  @Post()
  @Perfis(Papel.ADMIN)
  criarCategoriaAction(
    @Body({ schema: criarCategoriaSchema })
    dados: CriarCategoriaDto,
  ) {
    return this.categoriasService.criar(dados);
  }

  @Patch(':id')
  @Perfis(Papel.ADMIN)
  atualizarCategoriaAction(
    @Param('id', { schema: idSchema })
    id: number,

    @Body({ schema: atualizarCategoriaSchema })
    dados: AtualizarCategoriaDto,
  ) {
    return this.categoriasService.atualizar(id, dados);
  }

  @Patch(':id/desativar')
  @Perfis(Papel.ADMIN)
  desativarCategoriaAction(
    @Param('id', { schema: idSchema })
    id: number,
  ) {
    return this.categoriasService.desativar(id);
  }

  @Patch(':id/reativar')
  @Perfis(Papel.ADMIN)
  reativarCategoriaAction(
    @Param('id', { schema: idSchema })
    id: number,
  ) {
    return this.categoriasService.reativar(id);
  }
}
