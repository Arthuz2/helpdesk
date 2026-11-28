import { MikroOrmModule } from '@mikro-orm/nestjs';
import { AuthenticationModule, type Duration } from '@nestjs/authentication';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import mikroOrmConfig from './mikro-orm.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MikroOrmModule.forRoot(mikroOrmConfig),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        accessToken: {
          key: config.getOrThrow<string>('JWT_SECRET'),
          issuer: 'helpdesk',
          audience: 'helpdesk',
          ttl: config.get<Duration>('JWT_TTL', '8h'),
        },
        refreshToken: false,
      }),
    }),
    EventEmitterModule.forRoot(),
  ],
})
export class AppModule {}
