# Runbook

## Repositórios e branches
| Repo | Conteúdo | Branch | CI |
|---|---|---|---|
| `MatheusAnsolin/rei` | web + docs | `main` | verify + e2e (faz checkout do `api1`) |
| `MatheusAnsolin/api1` | API | `master` | verify (com Postgres) + imagem Docker com smoke |

Falha de workflow → o GitHub envia e-mail ao Matheus (monitor gratuito, sem conta extra).

## Ambiente local
| Serviço | Porta | Como subir |
|---|---|---|
| Postgres 17 (bancos `rei` e `rei_test`) | 5433 | `cd api1 && npm run db:up` |
| API (watch) | 3000 | `cd api1 && npm run dev` |
| API em container | 3000 | `cd api1 && docker compose --profile full up -d --build --wait` |
| Web (dev) | 5173 | `cd rei && npm run dev` |
| Web (build de produção) | 4173 | `cd rei && npm run build && npm run preview` |

- Swagger da API: http://localhost:3000/docs
- Logs da API em container: `docker compose -f ../api1/compose.yaml --profile full logs -f api`
- Zerar o banco local: `cd api1 && docker compose down -v && npm run db:up && npm run db:deploy`

## Contas e serviços usados
| Serviço | Para quê | Custo | Quem cadastra |
|---|---|---|---|
| GitHub (pessoal) | código, CI, e-mail de falha | R$ 0 | já existe |
| Cloudflare Quick Tunnel | demo (CA-44) | R$ 0, sem conta | — |
| VPS (v1.1) | produção | mensalidade, **exige aprovação** | Matheus |

## Segredos
Nenhum segredo é necessário na v1 (tudo local; `.env.test` só tem credenciais do Postgres descartável). Os segredos de produção estão listados em `plano-de-deploy.md` e serão cadastrados pelo Matheus no servidor (v1.1).

## Riscos conhecidos de dependências
- **Prisma 7.10.1 (CLI)**: o `npm audit` aponta `mysql2` (não usamos MySQL) e `effect` (ReDoS ao ler o arquivo de configuração, que é nosso). Nenhum dos dois está no caminho das requisições. A correção sugerida seria rebaixar para o Prisma 6. Rever quando o Prisma 8 sair da RC.
- **Node local 22.15**: algumas dependências pedem ≥ 22.18 (só avisos). CI e Docker usam Node 24. Recomendado atualizar o Node local para o 24 LTS.

## Demo e produção
Ver `plano-de-deploy.md` (demo por túnel na v1; VPS na v1.1).
