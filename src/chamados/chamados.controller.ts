import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { idSchema } from '../comum/id.schema.js';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { UsuarioLogado } from '../comum/usuario-logado.decorator.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { ChamadosService } from './chamados.service.js';
import { type AbrirChamadoDto, abrirChamadoSchema } from './dto/abrir-chamado.dto.js';
import {
  type EncaminharChamadoDto,
  encaminharChamadoSchema,
} from './dto/encaminhar-chamado.dto.js';
import { type FiltrarChamadosDto, filtrarChamadosSchema } from './dto/filtrar-chamados.dto.js';
import { type ReabrirChamadoDto, reabrirChamadoSchema } from './dto/reabrir-chamado.dto.js';
import { type ResolverChamadoDto, resolverChamadoSchema } from './dto/resolver-chamado.dto.js';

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

  @Get()
  @Perfis(Papel.TECNICO, Papel.ADMIN)
  pesquisarChamadosAction(
    @Query({ schema: filtrarChamadosSchema })
    filtros: FiltrarChamadosDto,
  ) {
    return this.chamadosService.pesquisar(filtros);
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

  @Patch(':id/encaminhar')
  @Perfis(Papel.TECNICO)
  encaminharChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @Body({ schema: encaminharChamadoSchema })
    dados: EncaminharChamadoDto,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.encaminhar(id, dados, usuario);
  }

  @Patch(':id/resolver')
  @Perfis(Papel.TECNICO)
  resolverChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @Body({ schema: resolverChamadoSchema })
    dados: ResolverChamadoDto,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.resolver(id, dados, usuario);
  }

  @Patch(':id/confirmar')
  confirmarChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.confirmar(id, usuario);
  }

  @Patch(':id/reabrir')
  reabrirChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @Body({ schema: reabrirChamadoSchema })
    dados: ReabrirChamadoDto,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.reabrir(id, dados, usuario);
  }
}
