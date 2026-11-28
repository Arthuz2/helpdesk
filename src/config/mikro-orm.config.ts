import { ReflectMetadataProvider } from '@mikro-orm/decorators/legacy';
import { Migrator } from '@mikro-orm/migrations';
import { defineConfig } from '@mikro-orm/mysql';
import { SeedManager } from '@mikro-orm/seeder';
import { env } from './env.js';

export default defineConfig({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  dbName: env.DB_NAME,
  debug: env.DB_DEBUG,
  entities: ['dist/src/**/*.entity.js'],
  entitiesTs: ['src/**/*.entity.ts'],
  discovery: { warnWhenNoEntities: false },
  metadataProvider: ReflectMetadataProvider,
  extensions: [Migrator, SeedManager],
  migrations: {
    path: 'dist/database/migrations',
    pathTs: 'database/migrations',
    glob: '!(*.d).{js,ts}',
  },
  seeder: {
    path: 'dist/database/seeders',
    pathTs: 'database/seeders',
    defaultSeeder: 'DatabaseSeeder',
    glob: '!(*.d).{js,ts}',
  },
});
