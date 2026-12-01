import { z } from 'zod';

export const criarCategoriaSchema = z.object({
  nome: z.string().trim().min(2).max(80),
});

export type CriarCategoriaDto = z.infer<typeof criarCategoriaSchema>;
