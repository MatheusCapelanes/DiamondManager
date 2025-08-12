# Diamond Manager Backend (MVP Inicial)

## Módulos Implementados
- AuthModule (login JWT)
- UsersModule (CRUD básico para usuários - create/list/get)
- CooperadosModule (cadastro e listagem de cooperados)

## Stack
- NestJS 10
- Prisma + PostgreSQL (Supabase em produção)
- JWT Auth
- class-validator para DTOs

## Estrutura de Pastas (parcial)
```
src/
  app.module.ts
  main.ts
  prisma.service.ts
  auth/
  users/
  cooperados/
prisma/
  schema.prisma
```

## DTOs Principais
Ver diretórios `src/users/dto` e `src/cooperados/dto`.

## Executar Localmente
1. Copie `.env.example` para `.env` e ajuste o DATABASE_URL (ex: Supabase ou local).
2. Instale dependências:
	`npm install`
3. Rode migração inicial:
	`npx prisma migrate dev --name init`
4. Inicie em desenvolvimento:
	`npm run start:dev`

## Próximos Passos Recomendados
1. Adicionar AuthGuard(JWT) nas rotas e RolesGuard.
2. Seed de usuário ADMIN inicial.
3. Endpoints de update/delete (soft delete) para usuários e cooperados.
4. ConfigModule para variáveis de ambiente tipadas.
5. Middleware / interceptor de logging e auditoria (quem criou / modificou).
6. Rate limiting e Helmet para security hardening.
7. Tests unitários e e2e.
8. Versionar API (`/api/v1`).

## Observações
- JWT expira em 1d (auth.module.ts).
- A criação de usuário é aberta no momento; depois restringir a ADMIN.
