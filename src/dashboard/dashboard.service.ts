import { Injectable } from '@nestjs/common';
import { ChamadosService } from '../chamados/chamados.service.js';
import type { Periodo } from '../comum/periodo.js';

@Injectable()
export class DashboardService {
  constructor(private readonly chamadosService: ChamadosService) {}

  buscarIndicadores(periodo: Periodo) {
    return this.chamadosService.indicadores(periodo);
  }
}
