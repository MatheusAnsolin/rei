# 0004: Stack da v1 (reescrita do zero)
Data: 2026-12-21
Status: aceita (versões ajustadas pela 0011)
Decidido por: Claude, com delegação explícita do Matheus ("seguir recomendação nova, padrões de mercado")

## Contexto
O código legado não precisa ser seguido (ADR 0007). Critérios: tecnologia amplamente usada no mercado em 2026 (empregabilidade e material de estudo), TypeScript de ponta a ponta, testes automatizáveis pelo loop sem intervenção, portabilidade entre provedores (container + Postgres padrão), custo R$ 0.

## Opções consideradas
| Camada | Opção | Prós | Contras |
|---|---|---|---|
| API | **NestJS + Prisma** | Padrão de mercado no Brasil; módulos, DI e validação prontos; OpenAPI automático; Prisma com migrations versionadas | Mais cerimônia que um micro-framework |
| API | Fastify/Hono + Drizzle | Leve, rápido | Menos estrutura; o loop teria de inventar convenções |
| API | Express (legado) | Conhecido | Sem tipagem/validação/estrutura nativas |
| Web | **React + Vite (SPA/PWA)** | Framework de UI mais usado; build estático hospedável em qualquer lugar | Sem SSR (irrelevante para um cardápio de loja) |
| Web | Next.js | SSR, popular | Puxa para hospedagem Node/Vercel; a API já é separada |
| Web | Angular (legado) | Já havia telas | Menor mercado em produto; telas são triviais de refazer |

## Decisão
| Camada | Escolha |
|---|---|
| Runtime | Node.js 22 LTS, npm, TypeScript estrito |
| API (`api1`) | NestJS 11 + Prisma ORM + PostgreSQL 17; validação com `class-validator`; OpenAPI via `@nestjs/swagger`; auth do admin com JWT em cookie httpOnly + senha com argon2 |
| Testes API | Jest (unitário) + Supertest (e2e) contra Postgres real em Docker |
| Web (`rei`) | React 19 + Vite + TypeScript; React Router; TanStack Query; Tailwind CSS + shadcn/ui; `vite-plugin-pwa` |
| Contrato | `openapi-typescript` + `openapi-fetch`: cliente tipado gerado do `openapi.json` publicado pela API |
| Testes Web | Vitest + Testing Library (unitário) + Playwright (e2e do fluxo de pedido) |
| Banco local | PostgreSQL 17 via Docker Compose |
| Empacotamento | API em imagem Docker; Web como build estático |
| Qualidade | ESLint + Prettier; GitHub Actions rodando lint, testes e build em cada push |
| Pix | Geração do payload BR Code (EMV, CRC16) na API, sem gateway; QR renderizado no front |

## Consequências
- Positivas: stack de mercado, contrato tipado entre os dois repos, tudo testável localmente com `docker compose`.
- Negativas / dívida assumida: dois cliques de cerimônia (NestJS) para coisas pequenas; o cliente tipado precisa ser regenerado quando o contrato mudar (script `npm run api:types`).
- Gatilho de revisão: necessidade de SEO forte (avaliar SSR) ou de tempo real intenso (avaliar WebSocket/SSE em vez de polling).

## Referências
- Documentação oficial de NestJS, Prisma, Vite, React (consultadas em 2026-12-21 para versões).
