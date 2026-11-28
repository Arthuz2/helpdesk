import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { idSchema } from '../comum/id.schema.js';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { UsuarioLogado } from '../comum/usuario-logado.decorator.js';
import { type AtualizarUsuarioDto, atualizarUsuarioSchema } from './dto/atualizar-usuario.dto.js';
import { type CriarUsuarioDto, criarUsuarioSchema } from './dto/criar-usuario.dto.js';
import type { Usuario } from './usuario.entity.js';
import { UsuariosService } from './usuarios.service.js';

@ApiTags('usuarios')
@Controller('usuarios')
@Perfis(Papel.ADMIN)
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  criarUsuarioAction(
    @Body({ schema: criarUsuarioSchema })
    dados: CriarUsuarioDto,
  ) {
    return this.usuariosService.criar(dados);
  }

  @Get()
  listarUsuariosAction() {
    return this.usuariosService.listar();
  }

  @Get(':id')
  buscarUsuarioAction(
    @Param('id', { schema: idSchema })
    id: number,
  ) {
    return this.usuariosService.buscarPorId(id);
  }

  @Patch(':id')
  atualizarUsuarioAction(
    @Param('id', { schema: idSchema })
    id: number,

    @Body({ schema: atualizarUsuarioSchema })
    dados: AtualizarUsuarioDto,
  ) {
    return this.usuariosService.atualizar(id, dados);
  }

  @Patch(':id/desativar')
  desativarUsuarioAction(
    @Param('id', { schema: idSchema })
    id: number,

    @UsuarioLogado()
    administrador: Usuario,
  ) {
    return this.usuariosService.desativar(id, administrador);
  }

  @Patch(':id/reativar')
  reativarUsuarioAction(
    @Param('id', { schema: idSchema })
    id: number,
  ) {
    return this.usuariosService.reativar(id);
  }
}
