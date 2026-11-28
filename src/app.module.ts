import { MikroOrmModule } from '@mikro-orm/nestjs';
import { AuthenticationModule } from '@nestjs/authentication';
import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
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
    EventEmitterModule.forRoot(),
  ],
})
export class AppModule {}
