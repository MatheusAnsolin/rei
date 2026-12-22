# Rei do Açaí

Canal próprio de pedidos da loja Rei do Açaí: o cliente monta o açaí pelo celular, paga com Pix (sem taxa de intermediário) ou na retirada, e acompanha o pedido; a loja opera tudo por um painel.

- **Este repositório**: web app (React + Vite) e toda a documentação do produto em [`docs/`](docs/).
- **API**: [`MatheusAnsolin/api1`](https://github.com/MatheusAnsolin/api1) (NestJS + Prisma + PostgreSQL).

## Rodando localmente

Pré-requisitos: Node 22.12+ (24 recomendado), Docker e os dois repositórios lado a lado (`rei/` e `api1/`).

```bash
cd api1 && npm run setup && npm run dev     # API em :3000
cd rei  && npm run setup && npm run dev     # web em http://localhost:5173
```

Testes: `npm run verify` (unitários + build) e `npm run e2e` (ponta a ponta com a API real).

## Documentação
- [Visão](docs/produto/visao.md) · [Regras de negócio](docs/produto/regras-de-negocio.md) · [Versão 1.0](docs/versoes/v1.0.md) · [Progresso](docs/PROGRESSO.md)
- [Decisões (ADRs)](docs/decisoes/) · [Runbook](docs/operacao/runbook.md) · [Plano de deploy](docs/operacao/plano-de-deploy.md)

O protótipo anterior (Angular) está preservado na tag `legado-2025`.
