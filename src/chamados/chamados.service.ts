import { EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CategoriasService } from '../categorias/categorias.service.js';
import { Papel } from '../comum/papel.enum.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { ChamadoRepository } from './chamado.repository.js';
import type { AbrirChamadoDto } from './dto/abrir-chamado.dto.js';
import { HistoricoChamado } from './historico-chamado.entity.js';
import { StatusChamado } from './status-chamado.js';

@Injectable()
export class ChamadosService {
  constructor(
    private readonly chamados: ChamadoRepository,
    @InjectRepository(HistoricoChamado)
    private readonly historicos: EntityRepository<HistoricoChamado>,
    private readonly categoriasService: CategoriasService,
    private readonly usuariosService: UsuariosService,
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

  listarFila() {
    return this.chamados.find(
      { status: StatusChamado.ABERTO },
      { populate: ['solicitante', 'categoria'], orderBy: { abertoEm: 'ASC', id: 'ASC' } },
    );
  }

  async listarAtendendo(usuario: Usuario) {
    const tecnico = await this.buscarTecnico(usuario);

    return this.chamados.find(
      { status: StatusChamado.EM_ATENDIMENTO, tecnico },
      { populate: ['solicitante', 'categoria'], orderBy: { abertoEm: 'ASC', id: 'ASC' } },
    );
  }

  async assumir(id: number, usuario: Usuario) {
    const chamado = await this.chamados.findOne(id);
    if (!chamado) {
      throw new NotFoundException('Chamado não encontrado');
    }
    if (chamado.status !== StatusChamado.ABERTO) {
      throw new ConflictException('Este chamado não está mais aberto para ser assumido');
    }

    const tecnico = await this.buscarTecnico(usuario);
    const statusAnterior = chamado.status;

    chamado.mudarStatus(StatusChamado.EM_ATENDIMENTO);
    chamado.tecnico = tecnico;
    const historico = new HistoricoChamado(chamado, usuario, statusAnterior, chamado.status);

    return this.chamados.salvarComHistorico(chamado, historico);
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

  private async buscarTecnico(usuario: Usuario) {
    const tecnico = await this.usuariosService.buscarTecnicoDoUsuario(usuario.id);
    if (!tecnico) {
      throw new ForbiddenException('Usuário não está cadastrado como técnico');
    }

    return tecnico;
  }
}
