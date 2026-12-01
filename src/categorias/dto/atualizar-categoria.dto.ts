import type { z } from 'zod';
import { criarCategoriaSchema } from './criar-categoria.dto.js';

export const atualizarCategoriaSchema = criarCategoriaSchema.partial();

export type AtualizarCategoriaDto = z.infer<typeof atualizarCategoriaSchema>;
