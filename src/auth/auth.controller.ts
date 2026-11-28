import { Public } from '@nestjs/authentication';
import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { UsuarioLogado } from '../comum/usuario-logado.decorator.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { AuthService } from './auth.service.js';
import { type LoginDto, loginSchema } from './dto/login.dto.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  loginAction(
    @Body({ schema: loginSchema })
    dados: LoginDto,
  ) {
    return this.authService.login(dados);
  }

  @Get('me')
  usuarioLogadoAction(
    @UsuarioLogado()
    usuario: Usuario,
  ) {
    return usuario;
  }
}
