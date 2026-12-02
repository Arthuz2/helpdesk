import { z } from 'zod';

export const encaminharChamadoSchema = z.object({
  tecnicoId: z.number().int().positive(),
  comentario: z.string().trim().min(1),
});

export type EncaminharChamadoDto = z.infer<typeof encaminharChamadoSchema>;
