import { Migration } from '@mikro-orm/migrations';

export class Migration20261201000000 extends Migration {
  override name = 'Migration20261201000000';

  override up(): void | Promise<void> {
    this.addSql(`
      CREATE TABLE categoria (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(80) NOT NULL,
        ativo TINYINT(1) NOT NULL DEFAULT TRUE,
        UNIQUE KEY categoria_nome_unique (nome)
      ) DEFAULT CHARACTER SET utf8mb4 ENGINE = InnoDB;
    `);
  }

  override down(): void | Promise<void> {
    this.addSql('DROP TABLE IF EXISTS categoria;');
  }
}
