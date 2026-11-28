import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  senha: z.string().min(1).max(256),
});

export type LoginDto = z.infer<typeof loginSchema>;
