import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { PerfisGuard } from '../comum/perfis.guard.js';
import { UsuariosModule } from '../usuarios/usuarios.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtStrategy } from './jwt.strategy.js';

@Module({
  imports: [UsuariosModule],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, { provide: APP_GUARD, useClass: PerfisGuard }],
})
export class AuthModule {}
