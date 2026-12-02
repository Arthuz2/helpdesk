import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { idSchema } from '../comum/id.schema.js';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { UsuarioLogado } from '../comum/usuario-logado.decorator.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { ChamadosService } from './chamados.service.js';
import { type AbrirChamadoDto, abrirChamadoSchema } from './dto/abrir-chamado.dto.js';

@ApiTags('chamados')
@Controller('chamados')
export class ChamadosController {
  constructor(private readonly chamadosService: ChamadosService) {}

  @Post()
  abrirChamadoAction(
    @Body({ schema: abrirChamadoSchema })
    dados: AbrirChamadoDto,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.abrir(dados, usuario);
  }

  @Get('meus')
  listarMeusChamadosAction(
    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.listarMeus(usuario);
  }

  @Get('fila')
  @Perfis(Papel.TECNICO, Papel.ADMIN)
  listarFilaAction() {
    return this.chamadosService.listarFila();
  }

  @Get('atendendo')
  @Perfis(Papel.TECNICO)
  listarAtendendoAction(
    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.listarAtendendo(usuario);
  }

  @Get(':id')
  buscarChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.buscarPorId(id, usuario);
  }

  @Patch(':id/assumir')
  @Perfis(Papel.TECNICO)
  assumirChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.assumir(id, usuario);
  }
}
