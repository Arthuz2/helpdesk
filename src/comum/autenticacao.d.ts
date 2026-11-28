import type { Usuario } from '../usuarios/usuario.entity.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: Usuario;
    refreshTokens: false;
  }
}
