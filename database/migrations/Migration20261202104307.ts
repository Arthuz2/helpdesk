import { Migration } from '@mikro-orm/migrations';

export class Migration20261202104307 extends Migration {
  override name = 'Migration20261202104307';

  override up(): void | Promise<void> {
    this.addSql(`
      CREATE TABLE chamado (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(120) NOT NULL,
        descricao TEXT NOT NULL,
        prioridade ENUM('BAIXA', 'MEDIA', 'ALTA') NOT NULL,
        solicitante_id INT UNSIGNED NOT NULL,
        tecnico_id INT UNSIGNED NULL,
        categoria_id INT UNSIGNED NOT NULL,
        status ENUM('ABERTO', 'EM_ATENDIMENTO', 'RESOLVIDO', 'FINALIZADO') NOT NULL DEFAULT 'ABERTO',
        aberto_em DATETIME NOT NULL,
        finalizado_em DATETIME NULL,
        KEY chamado_solicitante_id_index (solicitante_id),
        KEY chamado_tecnico_id_index (tecnico_id),
        KEY chamado_categoria_id_index (categoria_id),
        CONSTRAINT chamado_solicitante_id_foreign FOREIGN KEY (solicitante_id) REFERENCES usuario (id),
        CONSTRAINT chamado_tecnico_id_foreign FOREIGN KEY (tecnico_id) REFERENCES tecnico (id) ON DELETE SET NULL,
        CONSTRAINT chamado_categoria_id_foreign FOREIGN KEY (categoria_id) REFERENCES categoria (id)
      ) DEFAULT CHARACTER SET utf8mb4 ENGINE = InnoDB;
    `);

    this.addSql(`
      CREATE TABLE historico_chamado (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        chamado_id INT UNSIGNED NOT NULL,
        usuario_id INT UNSIGNED NOT NULL,
        status_anterior ENUM('ABERTO', 'EM_ATENDIMENTO', 'RESOLVIDO', 'FINALIZADO') NULL,
        status_novo ENUM('ABERTO', 'EM_ATENDIMENTO', 'RESOLVIDO', 'FINALIZADO') NOT NULL,
        comentario TEXT NULL,
        criado_em DATETIME NOT NULL,
        KEY historico_chamado_chamado_id_index (chamado_id),
        KEY historico_chamado_usuario_id_index (usuario_id),
        CONSTRAINT historico_chamado_chamado_id_foreign FOREIGN KEY (chamado_id) REFERENCES chamado (id),
        CONSTRAINT historico_chamado_usuario_id_foreign FOREIGN KEY (usuario_id) REFERENCES usuario (id)
      ) DEFAULT CHARACTER SET utf8mb4 ENGINE = InnoDB;
    `);
  }

  override down(): void | Promise<void> {
    this.addSql('DROP TABLE IF EXISTS historico_chamado;');
    this.addSql('DROP TABLE IF EXISTS chamado;');
  }
}
