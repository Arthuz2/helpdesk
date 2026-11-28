import { PasswordHasher, TokenService } from '@nestjs/authentication';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import type { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async login({ email, senha }: LoginDto) {
    const usuario = await this.validarCredenciais(email, senha);
    if (!usuario) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }

    const { accessToken, expiresIn } = await this.tokens.issue(String(usuario.id), {
      method: 'password',
    });

    return { accessToken, expiresIn, usuario };
  }

  async validarCredenciais(email: string, senha: string): Promise<Usuario | null> {
    const usuario = await this.usuariosService.buscarPorEmail(email);
    const senhaConfere = await this.hasher.verify(senha, usuario?.senha);

    if (!usuario || !senhaConfere || !usuario.ativo) return null;

    return usuario;
  }
}
