import { EntityRepository, type FilterQuery } from '@mikro-orm/mysql';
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
import { diaNoFuso, diasEntre, intervaloDoPeriodo, type Periodo } from '../comum/periodo.js';
import type { Usuario } from '../usuarios/usuario.entity.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import type { Chamado } from './chamado.entity.js';
import { ChamadoRepository } from './chamado.repository.js';
import type { AbrirChamadoDto } from './dto/abrir-chamado.dto.js';
import type { EncaminharChamadoDto } from './dto/encaminhar-chamado.dto.js';
import type { FiltrarChamadosDto } from './dto/filtrar-chamados.dto.js';
import type { ReabrirChamadoDto } from './dto/reabrir-chamado.dto.js';
import type { ResolverChamadoDto } from './dto/resolver-chamado.dto.js';
import { HistoricoChamado } from './historico-chamado.entity.js';
import { StatusChamado } from './status-chamado.js';

const CHAMADOS_POR_PAGINA = 20;

function escaparLike(texto: string) {
  return texto.replace(/[\\%_]/g, (caractere) => `\\${caractere}`);
}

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

  async pesquisar(filtros: FiltrarChamadosDto) {
    const where: FilterQuery<Chamado> = {};

    if (filtros.texto) {
      where.titulo = { $like: `%${escaparLike(filtros.texto)}%` };
    }
    if (filtros.status) {
      where.status = filtros.status;
    }
    if (filtros.prioridade) {
      where.prioridade = filtros.prioridade;
    }
    if (filtros.categoriaId) {
      where.categoria = filtros.categoriaId;
    }
    if (filtros.setorId) {
      where.solicitante = { setor: filtros.setorId };
    }
    if (filtros.tecnicoId) {
      where.tecnico = filtros.tecnicoId;
    }
    if (filtros.abertoDe || filtros.abertoAte) {
      where.abertoEm = intervaloDoPeriodo({ de: filtros.abertoDe, ate: filtros.abertoAte });
    }

    const [itens, total] = await this.chamados.findAndCount(where, {
      populate: ['solicitante.setor', 'tecnico.usuario', 'categoria'],
      orderBy: { abertoEm: 'DESC', id: 'DESC' },
      limit: CHAMADOS_POR_PAGINA,
      offset: (filtros.pagina - 1) * CHAMADOS_POR_PAGINA,
    });

    return { itens, total, pagina: filtros.pagina, porPagina: CHAMADOS_POR_PAGINA };
  }

  async indicadores(periodo: Periodo) {
    const [porStatus, porSetor, porCategoria, porTecnico, dias, tempoMedioEmHoras] =
      await Promise.all([
        this.chamados.contarPorStatus(periodo),
        this.chamados.contarPorSetor(periodo),
        this.chamados.contarPorCategoria(periodo),
        this.chamados.contarPorTecnico(periodo),
        this.chamados.contarPorDia(periodo),
        this.chamados.tempoMedioEmHoras(periodo),
      ]);

    const total = Object.values(porStatus).reduce((soma, valor) => soma + valor, 0);

    return {
      total,
      porStatus,
      porSetor,
      porCategoria,
      porTecnico,
      porDia: this.preencherDias(dias, periodo),
      tempoMedioEmHoras,
    };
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
      { status: { $in: [StatusChamado.EM_ATENDIMENTO, StatusChamado.RESOLVIDO] }, tecnico },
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

  async encaminhar(id: number, dados: EncaminharChamadoDto, usuario: Usuario) {
    const { chamado, tecnico } = await this.buscarChamadoDoResponsavel(id, usuario);
    if (chamado.status !== StatusChamado.EM_ATENDIMENTO) {
      throw new ConflictException('Só é possível encaminhar chamados em atendimento');
    }
    if (dados.tecnicoId === tecnico.id) {
      throw new BadRequestException('Você já é o técnico responsável por este chamado');
    }

    const novoTecnico = await this.usuariosService.buscarTecnicoAtivoPorId(dados.tecnicoId);
    if (!novoTecnico) {
      throw new BadRequestException('Técnico não encontrado ou inativo');
    }

    chamado.tecnico = novoTecnico;
    const historico = new HistoricoChamado(
      chamado,
      usuario,
      chamado.status,
      chamado.status,
      dados.comentario,
    );

    return this.chamados.salvarComHistorico(chamado, historico);
  }

  async resolver(id: number, dados: ResolverChamadoDto, usuario: Usuario) {
    const { chamado } = await this.buscarChamadoDoResponsavel(id, usuario);
    const statusAnterior = chamado.status;

    chamado.mudarStatus(StatusChamado.RESOLVIDO);
    const historico = new HistoricoChamado(
      chamado,
      usuario,
      statusAnterior,
      chamado.status,
      dados.comentario,
    );

    return this.chamados.salvarComHistorico(chamado, historico);
  }

  async confirmar(id: number, usuario: Usuario) {
    const chamado = await this.buscarChamadoDoSolicitante(id, usuario);
    const statusAnterior = chamado.status;

    chamado.mudarStatus(StatusChamado.FINALIZADO);
    const historico = new HistoricoChamado(chamado, usuario, statusAnterior, chamado.status);

    return this.chamados.salvarComHistorico(chamado, historico);
  }

  async reabrir(id: number, dados: ReabrirChamadoDto, usuario: Usuario) {
    const chamado = await this.buscarChamadoDoSolicitante(id, usuario);
    if (chamado.status !== StatusChamado.RESOLVIDO) {
      throw new ConflictException('Só é possível reabrir chamados resolvidos');
    }

    const statusAnterior = chamado.status;
    chamado.mudarStatus(StatusChamado.EM_ATENDIMENTO);
    const historico = new HistoricoChamado(
      chamado,
      usuario,
      statusAnterior,
      chamado.status,
      dados.comentario,
    );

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

  private preencherDias(dias: { dia: string; total: number }[], periodo: Periodo) {
    const de = periodo.de ?? dias[0]?.dia;
    const ate = periodo.ate ?? (periodo.de ? diaNoFuso(new Date()) : dias.at(-1)?.dia);
    if (!de || !ate || de > ate) {
      return dias;
    }

    const totalDoDia = new Map(dias.map(({ dia, total }) => [dia, total]));

    return diasEntre(de, ate).map((dia) => ({ dia, total: totalDoDia.get(dia) ?? 0 }));
  }

  private async buscarChamadoDoSolicitante(id: number, usuario: Usuario) {
    const chamado = await this.chamados.findOne(id);
    if (!chamado) {
      throw new NotFoundException('Chamado não encontrado');
    }
    if (chamado.solicitante.id !== usuario.id) {
      throw new ForbiddenException('Só quem abriu o chamado pode confirmar ou reabrir');
    }

    return chamado;
  }

  private async buscarChamadoDoResponsavel(id: number, usuario: Usuario) {
    const chamado = await this.chamados.findOne(id);
    if (!chamado) {
      throw new NotFoundException('Chamado não encontrado');
    }

    const tecnico = await this.buscarTecnico(usuario);
    if (chamado.tecnico?.id !== tecnico.id) {
      throw new ForbiddenException('Só o técnico responsável pode alterar este chamado');
    }

    return { chamado, tecnico };
  }

  private async buscarTecnico(usuario: Usuario) {
    const tecnico = await this.usuariosService.buscarTecnicoDoUsuario(usuario.id);
    if (!tecnico) {
      throw new ForbiddenException('Usuário não está cadastrado como técnico');
    }

    return tecnico;
  }
}
