import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Ambiente } from './config/ambiente.enum.js';
import { env } from './config/env.js';
import { configurarSwagger } from './config/swagger.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.setGlobalPrefix('api');

  if (env.NODE_ENV !== Ambiente.PRODUCAO) {
    configurarSwagger(app);
  }

  await app.listen(3000);
}
await bootstrap();
