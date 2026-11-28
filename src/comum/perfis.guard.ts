import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Usuario } from '../usuarios/usuario.entity.js';
import type { Papel } from './papel.enum.js';
import { PERFIS_KEY } from './perfis.decorator.js';

@Injectable()
export class PerfisGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const perfisExigidos = this.reflector.getAllAndOverride<Papel[] | undefined>(PERFIS_KEY, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (!perfisExigidos?.length) return true;

    const { user } = ctx.switchToHttp().getRequest<{ user?: Usuario | null }>();
    if (!user || !perfisExigidos.includes(user.papel)) {
      throw new ForbiddenException('Seu perfil não tem acesso a este recurso');
    }
    return true;
  }
}
