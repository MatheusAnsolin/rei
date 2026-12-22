# 0001: Dois repositórios (rei = web, api1 = API), produto documentado no rei
Data: 2026-12-21
Status: aceita
Decidido por: Matheus

## Contexto
O produto (pedidos online da loja Rei do Açaí) estava dividido em dois repositórios incompletos: `rei` (front Angular) e `api1` (backend Express). Era preciso escolher entre monorepo, repositório novo ou manter os dois. O loop autônomo precisa de **um** lugar canônico para versões, progresso e regras.

## Opções consideradas
| Opção | Prós | Contras | Custo | Saída/migração |
|---|---|---|---|---|
| Monorepo no `rei` | Um CI, uma versão, mudanças atômicas front+API | Pipelines de deploy precisam de filtro por pasta | R$ 0 | Fácil separar depois com `git subtree split` |
| Repositório novo | Começo limpo | Perde histórico; terceiro repo para gerenciar | R$ 0 | — |
| **Manter dois repos** | Deploys independentes e simples (estático vs. servidor); cada repo com sua stack | Mudança de contrato exige dois PRs coordenados | R$ 0 | Fácil juntar depois |

## Decisão
Manter `rei` como **front web** e `api1` como **API**, com deploys independentes. Toda a documentação de **produto** (regras, versões, progresso, ADRs) vive no `rei/docs/`; o `api1/docs/` aponta para lá e guarda só o que é técnico da API.

## Consequências
- Positivas: deploys simples e isolados; o front pode ir ao ar em hospedagem estática.
- Negativas / dívida assumida: o contrato da API precisa ser versionado e explícito (OpenAPI no `api1`), e o front testa contra ele.
- Gatilho de revisão: mudanças de contrato frequentes que quebram um lado com o outro.

## Referências
- `docs/legado/analise.md`
