import { existsSync } from 'node:fs';
import { z } from 'zod';
import { Ambiente } from './ambiente.enum.js';

if (existsSync('.env')) {
  process.loadEnvFile();
}

const duracao = z.templateLiteral([z.number(), z.enum(['ms', 's', 'm', 'h', 'd', 'w'])]);

const envSchema = z.object({
  NODE_ENV: z.enum(Ambiente).default(Ambiente.DESENVOLVIMENTO),

  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive(),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_NAME: z.string().min(1),
  DB_DEBUG: z.stringbool().default(false),

  JWT_SECRET: z.string().min(32),
  JWT_TTL: duracao.default('8h'),

  FUSO_HORARIO: z.string().min(1).default('America/Sao_Paulo'),

  SEED_ADMIN_EMAIL: z.email().default('admin@helpdesk.local'),
  SEED_ADMIN_SENHA: z.string().min(8).default('admin123'),
});

const resultado = envSchema.safeParse(process.env);

if (!resultado.success) {
  throw new Error(`Variáveis de ambiente inválidas:\n${z.prettifyError(resultado.error)}`);
}

export const env = resultado.data;
