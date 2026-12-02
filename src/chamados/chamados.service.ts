import { BadRequestException, Injectable } from '@nestjs/common';
import { CategoriasService } from '../categorias/categorias.service.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { ChamadoRepository } from './chamado.repository.js';
import type { AbrirChamadoDto } from './dto/abrir-chamado.dto.js';
import { HistoricoChamado } from './historico-chamado.entity.js';

@Injectable()
export class ChamadosService {
  constructor(
    private readonly chamados: ChamadoRepository,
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
}
