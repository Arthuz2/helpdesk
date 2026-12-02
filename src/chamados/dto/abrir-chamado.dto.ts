import { z } from 'zod';
import { Prioridade } from '../prioridade.enum.js';

export const abrirChamadoSchema = z.object({
  titulo: z.string().trim().min(5).max(120),
  descricao: z.string().trim().min(1),
  prioridade: z.enum(Prioridade),
  categoriaId: z.number().int().positive(),
});

export type AbrirChamadoDto = z.infer<typeof abrirChamadoSchema>;
