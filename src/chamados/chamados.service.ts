import { EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CategoriasService } from '../categorias/categorias.service.js';
import { Papel } from '../comum/papel.enum.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { ChamadoRepository } from './chamado.repository.js';
import type { AbrirChamadoDto } from './dto/abrir-chamado.dto.js';
import { HistoricoChamado } from './historico-chamado.entity.js';

@Injectable()
export class ChamadosService {
  constructor(
    private readonly chamados: ChamadoRepository,
    @InjectRepository(HistoricoChamado)
    private readonly historicos: EntityRepository<HistoricoChamado>,
    private readonly categoriasService: CategoriasService,
  ) {}

  async abrir(dados: AbrirChamadoDto, usuario: Usuario) {
    const categoria = await this.categoriasService.buscarAtivaPorId(dados.categoriaId);
    if (!categoria) {
      throw new BadRequestException('Categoria não encontrada ou inativa');
    }

    const chamado = this.chamados.create({
      titulo: dados.titulo,
      descricao: dados.descricao,
      prioridade: dados.prioridade,
      solicitante: usuario,
      categoria,
    });
    const historico = new HistoricoChamado(chamado, usuario, null, chamado.status);

    return this.chamados.salvarComHistorico(chamado, historico);
  }

  listarMeus(usuario: Usuario) {
    return this.chamados.find(
      { solicitante: usuario.id },
      { populate: ['categoria'], orderBy: { abertoEm: 'DESC', id: 'DESC' } },
    );
  }

  async buscarPorId(id: number, usuario: Usuario) {
    const chamado = await this.chamados.findOne(id, {
      populate: ['solicitante.setor', 'tecnico.usuario', 'categoria'],
    });
    if (!chamado) {
      throw new NotFoundException('Chamado não encontrado');
    }
    if (usuario.papel === Papel.SOLICITANTE && chamado.solicitante.id !== usuario.id) {
      throw new ForbiddenException('Você não tem acesso a este chamado');
    }

    const historico = await this.historicos.find(
      { chamado: id },
      { populate: ['usuario'], orderBy: { criadoEm: 'ASC', id: 'ASC' } },
    );

    return { chamado, historico };
  }
}
