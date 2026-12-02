import { ApiTags } from '@nestjs/swagger';
import { Controller, Get } from '@nestjs/common';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { UsuariosService } from './usuarios.service.js';

@ApiTags('tecnicos')
@Controller('tecnicos')
@Perfis(Papel.TECNICO, Papel.ADMIN)
export class TecnicosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  listarTecnicosAtivosAction() {
    return this.usuariosService.listarTecnicosAtivos();
  }
}
