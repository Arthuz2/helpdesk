import type { z } from 'zod';
import { criarUsuarioSchema } from './criar-usuario.dto.js';

export const atualizarUsuarioSchema = criarUsuarioSchema.partial();

export type AtualizarUsuarioDto = z.infer<typeof atualizarUsuarioSchema>;
