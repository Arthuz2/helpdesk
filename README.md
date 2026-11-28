# Help Desk

Monólito com back-end em **NestJS 12 + MikroORM (MySQL)** e front-end em **React (Vite)** na pasta `client/`.

A documentação do projeto e os padrões de código estão no Notion: **Help Desk — Documentação do Projeto** e **Padrões de Projeto**.

## Pré-requisitos

- Node.js 24
- Docker com Docker Compose

## Primeira vez

```bash
npm install
cp .env.example .env
npm run db:up
npm run db:migrate
```

Troque o `JWT_SECRET` do `.env` por um valor aleatório (`openssl rand -hex 32`).

## Rodando

Em dois terminais:

```bash
npm run start:dev
npm run client:dev
```

- API: http://localhost:3000/api
- Front: http://localhost:5173 (as chamadas para `/api` vão para a API pelo proxy do Vite)

## Scripts

| Script                        | O que faz                                                            |
| ----------------------------- | -------------------------------------------------------------------- |
| `npm run start:dev`           | Sobe a API com recarga automática                                    |
| `npm run client:dev`          | Sobe o front                                                         |
| `npm run client:build`        | Gera o front em `build/client`                                       |
| `npm run db:up`               | Sobe o MySQL no Docker (porta 3307)                                  |
| `npm run db:migration:create` | Gera uma migration a partir das mudanças nas entidades               |
| `npm run db:migrate`          | Aplica as migrations pendentes                                       |
| `npm run db:seed`             | Roda `database/seeders/DatabaseSeeder.ts`                            |
| `npm test`                    | Testes unitários                                                     |
| `npm run lint`                | Oxlint em `src/`, `client/` e `database/`                            |
| `npm run lint:fix`            | Corrige o que o lint consegue sozinho                                |
| `npm run format`              | Formata tudo com Prettier                                            |
| `npm run format:check`        | Só confere a formatação                                              |
| `npm run check`               | Lint, formatação e tipos do back e do front (rode antes de abrir PR) |

## O que já está configurado

| Peça                  | Onde                                                                       | Como usar                                                                            |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Variáveis de ambiente | `@nestjs/config`, `.env`                                                   | Injete o `ConfigService`                                                             |
| Banco                 | `src/mikro-orm.config.ts`                                                  | Arquivos `*.entity.ts` em `src/` são carregados sozinhos                             |
| Migrations e seeds    | `database/`                                                                | Mudou uma entidade, rode `db:migration:create`                                       |
| Validação             | `ValidationPipe` global com `whitelist`                                    | DTOs com `class-validator`                                                           |
| Autenticação JWT      | `@nestjs/authentication` no `AppModule`                                    | Toda rota exige login, exceto as `@Public()`                                         |
| Eventos               | `@nestjs/event-emitter`                                                    | `EventEmitter2` e `@OnEvent()`                                                       |
| Prefixo e CORS        | `src/main.ts`                                                              | Rotas ficam em `/api`, front liberado no CORS                                        |
| Front                 | `client/` só com código; `vite.config.ts` e `tsconfig.client.json` na raiz | `api/cliente.ts` é o axios com o token; pastas `paginas/`, `componentes/` e `hooks/` |

Entidades usam os decorators de `@mikro-orm/decorators/legacy`. Declare o tipo em cada `@Property({ type: ... })` e use `Rel<>` em relações que formam ciclo de import.
