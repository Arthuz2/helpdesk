import type { z } from 'zod';
import { criarSetorSchema } from './criar-setor.dto.js';

export const atualizarSetorSchema = criarSetorSchema.partial();

export type AtualizarSetorDto = z.infer<typeof atualizarSetorSchema>;
