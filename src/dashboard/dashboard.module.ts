import { Module } from '@nestjs/common';
import { ChamadosModule } from '../chamados/chamados.module.js';
import { DashboardController } from './dashboard.controller.js';
import { DashboardService } from './dashboard.service.js';

@Module({
  imports: [ChamadosModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
