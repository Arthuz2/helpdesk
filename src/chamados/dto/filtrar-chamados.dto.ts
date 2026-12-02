import { z } from 'zod';
import { idSchema } from '../../comum/id.schema.js';
import { Prioridade } from '../prioridade.enum.js';
import { StatusChamado } from '../status-chamado.js';

export const filtrarChamadosSchema = z
  .object({
    texto: z.string().trim().min(1).max(120).optional(),
    status: z.enum(StatusChamado).optional(),
    prioridade: z.enum(Prioridade).optional(),
    categoriaId: idSchema.optional(),
    setorId: idSchema.optional(),
    tecnicoId: idSchema.optional(),
    abertoDe: z.iso.date().optional(),
    abertoAte: z.iso.date().optional(),
    pagina: z.coerce.number().int().positive().default(1),
  })
  .refine(({ abertoDe, abertoAte }) => !abertoDe || !abertoAte || abertoDe <= abertoAte, {
    error: 'A data inicial deve ser anterior à final',
    path: ['abertoAte'],
  });

export type FiltrarChamadosDto = z.infer<typeof filtrarChamadosSchema>;
