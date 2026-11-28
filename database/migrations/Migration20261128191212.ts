import { Migration } from '@mikro-orm/migrations';

export class Migration20261128191212 extends Migration {
  override name = 'Migration20261128191212';

  override up(): void | Promise<void> {
    this.addSql(`
      CREATE TABLE setor (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(80) NOT NULL,
        ativo TINYINT(1) NOT NULL DEFAULT TRUE,
        UNIQUE KEY setor_nome_unique (nome)
      ) DEFAULT CHARACTER SET utf8mb4 ENGINE = InnoDB;
    `);

    this.addSql(`
      CREATE TABLE usuario (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(120) NOT NULL,
        email VARCHAR(160) NOT NULL,
        senha VARCHAR(255) NOT NULL,
        papel ENUM('SOLICITANTE', 'TECNICO', 'ADMIN') NOT NULL,
        setor_id INT UNSIGNED NOT NULL,
        ativo TINYINT(1) NOT NULL DEFAULT TRUE,
        UNIQUE KEY usuario_email_unique (email),
        KEY usuario_setor_id_index (setor_id),
        CONSTRAINT usuario_setor_id_foreign FOREIGN KEY (setor_id) REFERENCES setor (id)
      ) DEFAULT CHARACTER SET utf8mb4 ENGINE = InnoDB;
    `);
  }

  override down(): void | Promise<void> {
    this.addSql('DROP TABLE IF EXISTS usuario;');
    this.addSql('DROP TABLE IF EXISTS setor;');
  }
}
