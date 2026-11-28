import { existsSync } from 'node:fs';
import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { Migrator } from '@mikro-orm/migrations';
import { defineConfig } from '@mikro-orm/mysql';
import { SeedManager } from '@mikro-orm/seeder';

if (existsSync('.env')) {
  process.loadEnvFile();
}

export default defineConfig({
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3307),
  user: process.env.DB_USER ?? 'helpdesk',
  password: process.env.DB_PASSWORD ?? 'helpdesk',
  dbName: process.env.DB_NAME ?? 'helpdesk',
  entities: ['dist/**/*.entity.js'],
  entitiesTs: ['src/**/*.entity.ts'],
  discovery: { warnWhenNoEntities: false },
  metadataProvider: ReflectMetadataProvider,
  extensions: [Migrator, SeedManager],
  migrations: {
    path: 'database/migrations',
    glob: '!(*.d).{js,ts}',
  },
  seeder: {
    path: 'database/seeders',
    defaultSeeder: 'DatabaseSeeder',
    glob: '!(*.d).{js,ts}',
  },
  debug: process.env.DB_DEBUG === 'true',
});
