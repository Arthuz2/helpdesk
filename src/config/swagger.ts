import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export const CAMINHO_DOCUMENTACAO = 'api/docs';

const ESQUEMA_DE_AUTENTICACAO = 'bearer';

export function configurarSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Help Desk API')
    .setDescription('Faça login em POST /api/auth/login e cole o accessToken em Authorize.')
    .setVersion('1.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, ESQUEMA_DE_AUTENTICACAO)
    .addSecurityRequirements(ESQUEMA_DE_AUTENTICACAO)
    .build();

  SwaggerModule.setup(CAMINHO_DOCUMENTACAO, app, () => SwaggerModule.createDocument(app, config), {
    swaggerOptions: { persistAuthorization: true },
  });
}
