# DeskPulse

Monólito com back-end em **NestJS 12 + MikroORM (MySQL)** e front-end em **React (Vite)** na pasta `client/`.

A documentação do projeto e os padrões de código estão no Notion: **DeskPulse — Documentação do Projeto** e **Padrões de Projeto**.

## Pré-requisitos

- Docker com Docker Compose
- Node.js 24 na máquina, para o editor e o lint funcionarem

## Rodando com Docker

```bash
cp .env.example .env
npm install
docker compose up --build
```

Troque o `JWT_SECRET` do `.env` por um valor aleatório (`openssl rand -hex 32`).

O `APP_ENV` do `.env` escolhe qual imagem o serviço `app` usa:

| `APP_ENV` | O que sobe                                                                                                                  |
| --------- | --------------------------------------------------------------------------------------------------------------------------- |
| `dev`     | API e Vite no mesmo container, com recarga automática. Instala as dependências e aplica as migrations ao subir              |
| `prod`    | API e front já compilados. Aplica as migrations e sobe a API, que também serve o front. O código da sua máquina não é usado |

Trocou o `APP_ENV`? Rode `docker compose up --build` de novo.

| Endereço                       | `dev`         | `prod` |
| ------------------------------ | ------------- | ------ |
| http://localhost:5173          | Front no Vite | —      |
| http://localhost:3000          | —             | Front  |
| http://localhost:3000/api      | API           | API    |
| http://localhost:3000/api/docs | Swagger       | —      |
| `localhost:3307`               | MySQL         | MySQL  |

Se alguma porta já estiver em uso, troque no `.env` com `APP_PORT`, `CLIENT_PORT` ou `DB_PORT`.

Comandos do projeto rodam dentro do container:

```bash
docker compose exec app npm run db:migration:create
docker compose exec app npm run db:migrate
docker compose exec app npm run db:seed
```

Mudou o `package.json`? Rode `docker compose restart app`. As dependências do container ficam num volume próprio, separado do `node_modules` da sua máquina.

Não rode `npx nest start --watch` na máquina ao mesmo tempo que o Docker com `APP_ENV=dev`: os dois usam a mesma pasta `dist/`.

Em produção, `DB_PASSWORD`, `DB_ROOT_PASSWORD` e `JWT_SECRET` precisam ter valores de verdade.

## Deploy

O site fica em https://deskpulse.porsino.dev, numa VPS com Coolify. A cada merge na `stable`, o workflow `.github/workflows/publicar-imagem.yml` gera a imagem de produção e publica em `ghcr.io/arthuz2/helpdesk`. A VPS só baixa a imagem, sem fazer build, e o redeploy é feito no painel do Coolify.

| Configuração no Coolify | Valor                                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Imagem                  | `ghcr.io/arthuz2/helpdesk:latest`                                                                                           |
| Porta                   | `3000`                                                                                                                      |
| Health check            | `GET /`                                                                                                                     |
| Banco                   | MySQL 8.4, em um recurso separado e sem porta pública                                                                       |
| Variáveis               | `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `JWT_TTL`, `SEED_ADMIN_EMAIL` e `SEED_ADMIN_SENHA` |

A imagem já define `NODE_ENV=production` e aplica as migrations ao subir. Cada publicação também ganha uma tag com o commit (`sha-...`), para voltar a uma versão anterior. O banco não volta junto.

## Scripts

| Script                        | O que faz                                                      |
| ----------------------------- | -------------------------------------------------------------- |
| `npm run dev`                 | `docker compose up`                                            |
| `npm run build`               | Compila a API e o front                                        |
| `npm test`                    | Testes com Vitest                                              |
| `npm run lint`                | Oxlint em `src/`, `client/` e `database/`                      |
| `npm run format`              | Formata tudo com Prettier                                      |
| `npm run check`               | Lint, formatação e tipos do back e do front (rode antes de PR) |
| `npm run db:migration:create` | Gera uma migration a partir das mudanças nas entidades         |
| `npm run db:migrate`          | Aplica as migrations pendentes                                 |
| `npm run db:seed`             | Roda `database/seeders/DatabaseSeeder.ts`                      |

O `dev:container` é o comando que o container roda no `APP_ENV=dev`; não precisa chamar.

## O que já está configurado

| Peça                  | Onde                                                                       | Como usar                                                                              |
| --------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Variáveis de ambiente | `src/config/env.ts` (Zod)                                                  | Importe `env` em vez de usar `process.env`; nova variável entra no schema              |
| Banco                 | `src/config/mikro-orm.config.ts`                                           | Arquivos `*.entity.ts` em `src/` são carregados sozinhos                               |
| Migrations e seeds    | `database/`                                                                | Mudou uma entidade, rode `db:migration:create`                                         |
| Validação             | `StandardSchemaValidationPipe` global                                      | Schemas Zod nas rotas: `@Body({ schema })`, `@Param('id', { schema })`                 |
| Autenticação JWT      | `@nestjs/authentication` no `AppModule`                                    | Toda rota exige login, exceto as `@Public()`                                           |
| Documentação da API   | `src/config/swagger.ts`                                                    | Swagger em `/api/docs` fora de produção; os schemas Zod das rotas viram a documentação |
| Prefixo `/api`        | `src/main.ts`                                                              | Todas as rotas da API ficam em `/api`                                                  |
| Front em produção     | `ServeStaticModule` no `AppModule`                                         | Com `NODE_ENV=production`, o Nest serve `build/client`                                 |
| Front                 | `client/` só com código; `vite.config.ts` e `tsconfig.client.json` na raiz | `api/cliente.ts` é o axios com o token; pastas `paginas/`, `componentes/` e `hooks/`   |
| Visual do front       | Mantine em `client/main.tsx`, tema em `client/tema.ts`                     | Importe os componentes de `@mantine/core`                                              |
| Dados do front        | TanStack Query, configurado em `client/api/queryClient.ts`                 | `useQuery` para buscar e `useMutation` para salvar, dentro de `client/hooks/`          |

Depois de gerar uma migration, deixe o SQL legível, como em `database/migrations/Migration20261128191212.ts`: palavras-chave em maiúsculo, um comando por `addSql` e quebrado em linhas. Confira com `docker compose exec app npx mikro-orm migration:check`.

Entidades usam os decorators de `@mikro-orm/decorators/legacy`. Declare o tipo em cada `@Property({ type: ... })` e use `Rel<>` em relações que formam ciclo de import.

## Bibliotecas do front

| Biblioteca                         | Para que serve                                                               | Documentação                               |
| ---------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------ |
| `@mantine/core` e `@mantine/hooks` | Componentes prontos: botão, campo, tabela, modal, layout                     | https://mantine.dev                        |
| `@mantine/form`                    | Formulários, validados com Zod pelo `schemaResolver`                         | https://mantine.dev/form/use-form          |
| `@mantine/notifications`           | Avisos na tela, com `notifications.show()`                                   | https://mantine.dev/x/notifications        |
| `@mantine/charts` (usa `recharts`) | Gráficos do dashboard                                                        | https://mantine.dev/charts/getting-started |
| `@tabler/icons-react`              | Ícones                                                                       | https://tabler.io/icons                    |
| `@tanstack/react-query`            | Buscar, salvar e atualizar dados da API                                      | https://tanstack.com/query                 |
| `date-fns`                         | Ler e formatar datas                                                         | https://date-fns.org                       |
| `@fontsource-variable/*`           | Fontes: Inter (texto), Plus Jakarta Sans (títulos), JetBrains Mono (códigos) | https://fontsource.org                     |

Datas da API são lidas com `parseISO` e formatadas com `format`, do `date-fns`. Textos como "há 2 horas" usam o locale `ptBR`. Campos de data usam `<TextInput type="date" />`.

## Autenticação e usuários

O `npm run db:seed` cria o setor **TI** e o primeiro administrador, com `SEED_ADMIN_EMAIL` e `SEED_ADMIN_SENHA` do `.env` (padrão `admin@helpdesk.local` / `admin123`).

| Rota                                | Quem acessa | O que faz                                         |
| ----------------------------------- | ----------- | ------------------------------------------------- |
| `POST /api/auth/login`              | Qualquer um | Recebe `email` e `senha`, devolve o `accessToken` |
| `GET /api/auth/me`                  | Logado      | Usuário do token                                  |
| `POST /api/usuarios`                | Admin       | Cria usuário                                      |
| `GET /api/usuarios`                 | Admin       | Lista usuários                                    |
| `GET /api/usuarios/:id`             | Admin       | Busca usuário                                     |
| `PATCH /api/usuarios/:id`           | Admin       | Edita os campos enviados                          |
| `PATCH /api/usuarios/:id/desativar` | Admin       | Exclusão lógica; o usuário perde o acesso na hora |
| `PATCH /api/usuarios/:id/reativar`  | Admin       | Libera o acesso de novo                           |

O token vai no cabeçalho `Authorization: Bearer <token>`. No Swagger (`/api/docs`), faça o login, copie o `accessToken` e cole em **Authorize**.

No controller de um módulo novo, coloque `@ApiTags('nome-do-modulo')` para agrupar as rotas no Swagger.

Para proteger as rotas de um módulo novo:

```ts
import { Public } from '@nestjs/authentication';
import { Papel } from '../comum/papel.enum.js';
import { Perfis } from '../comum/perfis.decorator.js';
import { UsuarioLogado } from '../comum/usuario-logado.decorator.js';

@Controller('chamados')
export class ChamadosController {
  @Get('fila')
  @Perfis(Papel.TECNICO, Papel.ADMIN)
  listarFilaAction() {}

  @Post()
  abrirChamadoAction(@UsuarioLogado() usuario: Usuario) {}
}
```

- Sem nada: qualquer usuário logado acessa.
- `@Perfis(...)`: só os perfis listados (403 para os outros).
- `@Public()`: não exige login.
- `@UsuarioLogado()`: injeta o usuário do token.

Precisa de dados de usuário em outro módulo? Importe o `UsuariosModule` e use o `UsuariosService`, sem acessar o repository de `Usuario` direto.
