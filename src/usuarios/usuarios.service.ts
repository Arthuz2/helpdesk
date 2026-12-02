import { EntityManager, EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import { PasswordHasher } from '@nestjs/authentication';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Papel } from '../comum/papel.enum.js';
import { SetoresService } from '../setores/setores.service.js';
import type { AtualizarUsuarioDto } from './dto/atualizar-usuario.dto.js';
import type { CriarUsuarioDto } from './dto/criar-usuario.dto.js';
import { Tecnico } from './tecnico.entity.js';
import { Usuario } from './usuario.entity.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarios: EntityRepository<Usuario>,
    @InjectRepository(Tecnico)
    private readonly tecnicos: EntityRepository<Tecnico>,
    private readonly em: EntityManager,
    private readonly setoresService: SetoresService,
    private readonly hasher: PasswordHasher,
  ) {}

  listar() {
    return this.usuarios.findAll({ populate: ['setor'], orderBy: { nome: 'ASC' } });
  }

  async buscarPorId(id: number) {
    const usuario = await this.usuarios.findOne(id, { populate: ['setor'] });
    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return usuario;
  }

  buscarPorEmail(email: string) {
    return this.usuarios.findOne({ email: email.trim().toLowerCase() });
  }

  buscarAtivoPorId(id: number) {
    return this.usuarios.findOne({ id, ativo: true }, { populate: ['setor'] });
  }

  buscarTecnicoDoUsuario(usuarioId: number) {
    return this.tecnicos.findOne({ usuario: usuarioId }, { populate: ['usuario'] });
  }

  buscarTecnicoAtivoPorId(id: number) {
    return this.tecnicos.findOne(
      { id, usuario: { ativo: true, papel: Papel.TECNICO } },
      { populate: ['usuario'] },
    );
  }

  listarTecnicosAtivos() {
    return this.tecnicos.find(
      { usuario: { ativo: true, papel: Papel.TECNICO } },
      { populate: ['usuario'], orderBy: { usuario: { nome: 'ASC' } } },
    );
  }

  async criar(dados: CriarUsuarioDto) {
    await this.garantirEmailDisponivel(dados.email);

    const usuario = this.em.create(Usuario, {
      nome: dados.nome,
      email: dados.email,
      senha: await this.hasher.hash(dados.senha),
      papel: dados.papel,
      setor: await this.buscarSetorAtivo(dados.setorId),
    });
    if (usuario.papel === Papel.TECNICO) {
      this.em.create(Tecnico, { usuario });
    }
    await this.em.flush();

    return usuario;
  }

  async atualizar(id: number, dados: AtualizarUsuarioDto) {
    const usuario = await this.buscarPorId(id);

    if (dados.email !== undefined && dados.email !== usuario.email) {
      await this.garantirEmailDisponivel(dados.email);
      usuario.email = dados.email;
    }
    if (dados.nome !== undefined) {
      usuario.nome = dados.nome;
    }
    if (dados.papel !== undefined) {
      usuario.papel = dados.papel;
    }
    if (dados.setorId !== undefined) {
      usuario.setor = await this.buscarSetorAtivo(dados.setorId);
    }
    if (dados.senha !== undefined) {
      usuario.senha = await this.hasher.hash(dados.senha);
    }
    if (usuario.papel === Papel.TECNICO) {
      await this.garantirTecnico(usuario);
    }
    await this.em.flush();

    return usuario;
  }

  async desativar(id: number, administrador: Usuario) {
    if (id === administrador.id) {
      throw new BadRequestException('Você não pode desativar o próprio usuário');
    }

    return this.mudarAtivo(id, false);
  }

  reativar(id: number) {
    return this.mudarAtivo(id, true);
  }

  private async mudarAtivo(id: number, ativo: boolean) {
    const usuario = await this.buscarPorId(id);
    usuario.ativo = ativo;

    await this.em.flush();

    return usuario;
  }

  private async garantirTecnico(usuario: Usuario) {
    const tecnicoExistente = await this.tecnicos.findOne({ usuario: usuario.id });
    if (!tecnicoExistente) {
      this.em.create(Tecnico, { usuario });
    }
  }

  private async garantirEmailDisponivel(email: string) {
    if (await this.buscarPorEmail(email)) {
      throw new ConflictException('Já existe um usuário com este e-mail');
    }
  }

  private async buscarSetorAtivo(setorId: number) {
    const setor = await this.setoresService.buscarAtivoPorId(setorId);
    if (!setor) {
      throw new BadRequestException('Setor não encontrado ou inativo');
    }

    return setor;
  }
}
