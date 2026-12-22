# 0011: Ajuste de versões e ferramentas da stack na fundação
Data: 2026-12-22
Status: aceita (complementa 0004; vale onde divergir)
Decidido por: Claude, no loop (decisão técnica menor dentro das suposições aprovadas)

## Contexto
A ADR 0004 foi escrita antes de instalar as ferramentas. Na fundação, as versões atuais e os padrões dos geradores oficiais divergiram dela.

## Decisão
| Item na 0004 | Adotado | Motivo |
|---|---|---|
| NestJS 11 | **NestJS 12** (ESM) | Versão atual |
| Jest (API) | **Vitest** | Padrão do Nest 12; mesmo runner do web |
| ESLint | **oxlint** (+ `tsc` + Prettier) | Padrão do Nest 12 e do template Vite |
| Prisma (sem versão) | **Prisma 7.10.1 fixado** | A tag `latest` aponta para a 8.0.0-rc |
| TypeScript (sem versão) | API: TS 6; web: TS 7 | Padrões dos geradores; `openapi-typescript` roda isolado com TS 5 |
| React Router (sem versão) | React Router 8 | Versão atual |
| Node 22 LTS | Node 24 no CI/Docker; mínimo 22.12 local | Várias dependências pedem ≥ 22.18 |

## Consequências
- Positivas: ferramentas atuais, mesmo runner de testes nos dois repos.
- Negativas: rever o Prisma quando a 8 for estável; os alertas do `npm audit` na CLI do Prisma 7 estão registrados no runbook.
- Gatilho de revisão: Prisma 8 estável; `openapi-typescript` com suporte a TS 7.
