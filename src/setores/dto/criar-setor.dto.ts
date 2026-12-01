import { z } from 'zod';

export const criarSetorSchema = z.object({
  nome: z.string().trim().min(2).max(80),
});

export type CriarSetorDto = z.infer<typeof criarSetorSchema>;
