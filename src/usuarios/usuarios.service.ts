import { EntityManager, EntityRepository } from '@mikro-orm/mysql';
import { InjectRepository } from '@mikro-orm/nestjs';
import { PasswordHasher } from '@nestjs/authentication';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SetoresService } from '../setores/setores.service.js';
import type { AtualizarUsuarioDto } from './dto/atualizar-usuario.dto.js';
import type { CriarUsuarioDto } from './dto/criar-usuario.dto.js';
import { Usuario } from './usuario.entity.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarios: EntityRepository<Usuario>,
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

  async criar(dados: CriarUsuarioDto) {
    await this.garantirEmailDisponivel(dados.email);

    const usuario = this.em.create(Usuario, {
      nome: dados.nome,
      email: dados.email,
      senha: await this.hasher.hash(dados.senha),
      papel: dados.papel,
      setor: await this.buscarSetorAtivo(dados.setorId),
    });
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
