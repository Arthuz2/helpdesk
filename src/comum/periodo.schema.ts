import { z } from 'zod';

export const periodoSchema = z
  .object({
    de: z.iso.date().optional(),
    ate: z.iso.date().optional(),
  })
  .refine(({ de, ate }) => !de || !ate || de <= ate, {
    error: 'A data inicial deve ser anterior à final',
    path: ['ate'],
  });
