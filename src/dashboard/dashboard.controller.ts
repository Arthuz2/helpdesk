import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { z } from 'zod';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { periodoSchema } from '../comum/periodo.schema.js';
import { DashboardService } from './dashboard.service.js';

@ApiTags('dashboard')
@Controller('dashboard')
@Perfis(Papel.ADMIN)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  buscarIndicadoresAction(
    @Query({ schema: periodoSchema })
    periodo: z.infer<typeof periodoSchema>,
  ) {
    return this.dashboardService.buscarIndicadores(periodo);
  }
}
