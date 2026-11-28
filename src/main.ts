import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.setGlobalPrefix('api', { exclude: ['/'] });
  app.enableCors({ origin: process.env.CLIENT_URL ?? 'http://localhost:5173' });
  await app.listen(3000);
}
await bootstrap();
