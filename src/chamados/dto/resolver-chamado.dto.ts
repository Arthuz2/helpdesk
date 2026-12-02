import { z } from 'zod';

export const resolverChamadoSchema = z.object({
  comentario: z.string().trim().min(1),
});

export type ResolverChamadoDto = z.infer<typeof resolverChamadoSchema>;
