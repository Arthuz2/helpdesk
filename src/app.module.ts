import { resolve } from 'node:path';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { AuthenticationModule } from '@nestjs/authentication';
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { AuthModule } from './auth/auth.module.js';
import { CategoriasModule } from './categorias/categorias.module.js';
import { ChamadosModule } from './chamados/chamados.module.js';
import { Ambiente } from './config/ambiente.enum.js';
import { DashboardModule } from './dashboard/dashboard.module.js';
import { env } from './config/env.js';
import mikroOrmConfig from './config/mikro-orm.config.js';

@Module({
  imports: [
    MikroOrmModule.forRoot(mikroOrmConfig),
    AuthenticationModule.forRoot({
      accessToken: {
        key: env.JWT_SECRET,
        issuer: 'helpdesk',
        audience: 'helpdesk',
        ttl: env.JWT_TTL,
      },
      refreshToken: false,
    }),
    AuthModule,
    CategoriasModule,
    ChamadosModule,
    DashboardModule,
    ...(env.NODE_ENV === Ambiente.PRODUCAO
      ? [
          ServeStaticModule.forRoot({
            rootPath: resolve('build/client'),
            exclude: ['/api/{*path}'],
          }),
        ]
      : []),
  ],
})
export class AppModule {}
