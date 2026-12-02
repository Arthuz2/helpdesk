import { z } from 'zod';

export const reabrirChamadoSchema = z.object({
  comentario: z.string().trim().min(1),
});

export type ReabrirChamadoDto = z.infer<typeof reabrirChamadoSchema>;
