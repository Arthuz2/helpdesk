import { z } from 'zod';
import { Papel } from '../../comum/papel.enum.js';

export const SENHA_MINIMO = 8;

export const criarUsuarioSchema = z.object({
  nome: z.string().trim().min(3).max(120),
  email: z.string().trim().toLowerCase().pipe(z.email().max(160)),
  senha: z.string().min(SENHA_MINIMO).max(256),
  papel: z.enum(Papel),
  setorId: z.number().int().positive(),
});

export type CriarUsuarioDto = z.infer<typeof criarUsuarioSchema>;
