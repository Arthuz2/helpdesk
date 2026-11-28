import { SetMetadata } from '@nestjs/common';
import type { Papel } from './papel.enum.js';

export const PERFIS_KEY = 'perfis';

export const Perfis = (...perfis: Papel[]) => SetMetadata(PERFIS_KEY, perfis);
