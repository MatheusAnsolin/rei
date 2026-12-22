# Progresso: v1.0
Atualizado: 2026-12-22 13:00

## Estado atual
Em andamento: fundação concluída; próximo é o CA-03 (schema Prisma + seed).
Último "deploy": nenhum ambiente publicado ainda (a demo por túnel é o CA-44).
CI: `api1` verde (verify + docker/smoke); `rei` aguardando o primeiro run.

## Ordem planejada (dependências)
1. API: CA-03 schema/seed → CA-05 OpenAPI + tipos → CA-10, CA-11 → CA-13, CA-21 → CA-12 → CA-14 → CA-30 → CA-31, CA-32 → CA-33, CA-34 → CA-37
2. Web: CA-15 → CA-16 → CA-17 → CA-18 → CA-19 → CA-20 → CA-35 → CA-36 → CA-37 (tela)
3. Integração e entrega: CA-40 → CA-41 → CA-42 → CA-44 → CA-43

## Critérios
### Fundação
- [x] CA-01 `[api]`: commit `1becbf4` (api1); `npm run verify` verde local e no CI (run 51099166862: verify + docker)
- [~] CA-02 `[web]`: verify e e2e integrado verdes localmente; falta o primeiro CI verde
- [ ] CA-03 `[api]` schema + migrations + seed
- [x] CA-04 `[api]`: `/health` sem banco, `/health/ready` com banco, logs JSON (pino) com `x-request-id` e sem dados pessoais; e2e `test/health.e2e-spec.ts`
- [ ] CA-05 OpenAPI exportado + tipos no web

### Cliente
- [ ] CA-10 · [ ] CA-11 · [ ] CA-12 · [ ] CA-13 · [ ] CA-14 · [ ] CA-21
- [ ] CA-15 · [ ] CA-16 · [ ] CA-17 · [ ] CA-18 · [ ] CA-19 · [ ] CA-20

### Loja
- [ ] CA-30 · [ ] CA-31 · [ ] CA-32 · [ ] CA-33 · [ ] CA-34 · [ ] CA-35 · [ ] CA-36 · [ ] CA-37

### Integração e entrega
- [ ] CA-40 · [ ] CA-41 · [ ] CA-42 · [ ] CA-43 · [ ] CA-44

## Decisões tomadas no loop (dentro das suposições aprovadas)
- Harness como scripts `npm` (mesmos nomes do contrato), sem instalar o `just`.
- NestJS **12** (não 11): era a versão atual. O padrão do framework trouxe **Vitest + oxlint** no lugar de Jest + ESLint; adotado nos dois repos.
- **Prisma 7.10.1 fixado**: a tag `latest` do npm aponta para a 8.0.0-rc, que além disso exige Node ≥ 22.18.
- TypeScript 7 no web (padrão do template Vite); `openapi-typescript` roda isolado com TS 5 via `npx`.
- O `api1` mantém a branch `master` (não renomeada, para não mexer nas configurações do GitHub).
- Removidos do scaffold: `@nestjs/mau`/script de deploy do Mau (nuvem paga do Nest), menções ao NestJS Observe (telemetria paga) e as skills de agente instaladas pelo `prisma init` e pela CLI do Nest.
- Postgres local na porta **5433**, com bancos `rei` (dev) e `rei_test` (e2e).
- Paleta visual própria (açaí roxo + acento verde): os CSS de tokens do legado estavam vazios.

## Diário curto
- 2026-12-21: análise do legado, regras, ADRs 0001–0007, especificação v1.0.
- 2026-12-22: ADRs 0008–0010 (Pix nas duas modalidades, VPS + demo por túnel, endereço por CEP); v1.0 aprovada. Tag `legado-2025` nos dois repos e remoção do código antigo. Fundação: API (NestJS 12, Prisma 7, compose, Dockerfile, CI verde) e web (React 19, Vite 8, Tailwind 4, Vitest, Playwright com e2e integrado contra a API em container, axe sem violações graves).
