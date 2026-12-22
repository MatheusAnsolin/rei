# rei: web app do Rei do Açaí (e casa da documentação do produto)

Contexto: **PESSOAL** (repositório `MatheusAnsolin/rei`). Regras globais em `~/.claude/CLAUDE.md`.

## Ao retomar uma sessão
1. Leia `docs/PROGRESSO.md` (estado vivo do loop) e `docs/versoes/v1.0.md`.
2. `git status` e `git log -5` aqui e em `../api1`.
3. Siga a skill `solo-loop` a partir do CA em andamento.

## Documentação (canônica para os dois repositórios, ADR 0001)
- `docs/produto/`: visão, regras de negócio (RN-xx com exemplos), glossário.
- `docs/versoes/`: especificações com critérios de aceite. `[web]` = este repo, `[api]` = `../api1`.
- `docs/decisoes/`: ADRs. Nunca edite uma ADR aceita: crie uma nova que a substitua.
- `docs/operacao/`: runbook, plano de deploy, demo.
- `docs/perguntas-abertas.md`: o que depende do dono da loja, com o padrão adotado.

## Comandos (harness, mesmos nomes em todos os projetos)
| Comando | Faz |
|---|---|
| `npm run setup` | instala dependências e o Chromium do Playwright |
| `npm run dev` | Vite em http://localhost:5173, com `/api` → `http://localhost:3000` (rode `npm run dev` no `../api1`) |
| `npm run lint` | oxlint + `tsc -b` + prettier check |
| `npm test` | Vitest + Testing Library (jsdom, sem rede) |
| `npm run verify` | **portão**: lint + test + build. Tem que passar antes de todo commit |
| `npm run e2e` | sobe a API real de `../api1` (Docker) e roda o Playwright contra o build de produção |
| `npm run e2e:down` | derruba a stack da API |
| `npm run smoke -- <url>` | checa web e `/api/health` de um ambiente |

## Convenções
- React 19 + Vite 8 + TypeScript 7 (strict), React Router 8, TanStack Query, Tailwind 4 (tokens `acai-*` e `folha-*` em `src/index.css`).
- O web sempre chama a API por **`/api`** (proxy do Vite em dev; Caddy em produção). Nada de URL fixa.
- **O servidor é a fonte da verdade** de preços e regras; o front só espelha para UX.
- Mobile-first (e2e roda como Pixel 7). Textos em pt-BR. Dinheiro em centavos; formatar com `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`.
- Testes de componente ao lado do código (`*.test.tsx`); e2e em `e2e/`.
- O `openapi-typescript` exige TypeScript 5: rode-o isolado via `npx -p typescript@5 -p openapi-typescript@7 openapi-typescript ...` (script `api:types`, CA-05).
- Branch de trabalho: `main` (o `api1` usa `master`).
- Commits: Conventional Commits referenciando o CA, ex.: `feat(checkout): endereço por CEP [CA-18]`.
