import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type { AtualizarSetorDto } from './dto/atualizar-setor.dto.js';
import type { CriarSetorDto } from './dto/criar-setor.dto.js';
import { SetorRepository } from './setor.repository.js';

@Injectable()
export class SetoresService {
  constructor(private readonly setores: SetorRepository) {}

  listarAtivos() {
    return this.setores.find({ ativo: true }, { orderBy: { nome: 'ASC' } });
  }

  listarTodos() {
    return this.setores.findAll({ orderBy: { nome: 'ASC' } });
  }

  buscarAtivoPorId(id: number) {
    return this.setores.findOne({ id, ativo: true });
  }

  async criar(dto: CriarSetorDto) {
    await this.garantirNomeDisponivel(dto.nome);

    const setor = this.setores.create({ nome: dto.nome });

    return this.setores.salvar(setor);
  }

  async atualizar(id: number, dto: AtualizarSetorDto) {
    const setor = await this.buscarPorId(id);

    if (dto.nome !== undefined && dto.nome !== setor.nome) {
      await this.garantirNomeDisponivel(dto.nome, id);
      setor.nome = dto.nome;
    }

    return this.setores.salvar(setor);
  }

  desativar(id: number) {
    return this.mudarAtivo(id, false);
  }

  async reativar(id: number) {
    return this.mudarAtivo(id, true);
  }

  private async buscarPorId(id: number) {
    const setor = await this.setores.findOne(id);

    if (!setor) {
      throw new NotFoundException('Setor não encontrado');
    }

    return setor;
  }

  private async mudarAtivo(id: number, ativo: boolean) {
    const setor = await this.buscarPorId(id);
    setor.ativo = ativo;

    return this.setores.salvar(setor);
  }

  private async garantirNomeDisponivel(nome: string, idDoProprioSetor?: number) {
    const setorComMesmoNome = await this.setores.findOne({ nome });

    if (setorComMesmoNome && setorComMesmoNome.id !== idDoProprioSetor) {
      throw new ConflictException('Já existe um setor com este nome');
    }
  }
}
