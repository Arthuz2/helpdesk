import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { idSchema } from '../comum/id.schema.js';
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

  @Get(':id')
  buscarChamadoAction(
    @Param('id', { schema: idSchema })
    id: number,

    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return this.chamadosService.buscarPorId(id, usuario);
  }
}
