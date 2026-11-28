import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';

@Injectable()
export class JwtStrategy extends JwtBearerProvider<Usuario> {
  constructor(
    private readonly usuariosService: UsuariosService,
    registry: AuthenticationRegistry,
  ) {
    super({ realm: 'helpdesk' });
    registry.registerProvider(this);
  }

  protected validate(claims: JwtClaims) {
    const usuarioId = Number(claims.sub);
    return Number.isInteger(usuarioId) ? this.usuariosService.buscarAtivoPorId(usuarioId) : null;
  }
}
