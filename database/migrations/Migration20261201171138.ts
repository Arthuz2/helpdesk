import { Migration } from '@mikro-orm/migrations';

export class Migration20261201171138 extends Migration {
  override name = 'Migration20261201171138';

  override up(): void | Promise<void> {
    this.addSql(`
      CREATE TABLE tecnico (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        usuario_id INT UNSIGNED NOT NULL,
        UNIQUE KEY tecnico_usuario_id_unique (usuario_id),
        CONSTRAINT tecnico_usuario_id_foreign FOREIGN KEY (usuario_id) REFERENCES usuario (id)
      ) DEFAULT CHARACTER SET utf8mb4 ENGINE = InnoDB;
    `);

    this.addSql(`
      INSERT INTO tecnico (usuario_id)
      SELECT id FROM usuario WHERE papel = 'TECNICO';
    `);
  }

  override down(): void | Promise<void> {
    this.addSql('DROP TABLE IF EXISTS tecnico;');
  }
}
