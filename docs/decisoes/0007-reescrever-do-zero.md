# 0007: Reescrever os dois repositórios do zero
Data: 2026-12-21
Status: aceita
Decidido por: Matheus

## Contexto
O `api1` não executa e o `rei` é um protótipo sobre json-server, com bugs de dado (ver `docs/legado/analise.md`). A stack nova (ADR 0004) é outra.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Evoluir o código existente | Aproveita telas | Stack diferente; bugs estruturais |
| **Apagar e recomeçar nos mesmos repositórios** | Histórico preservado no git; endereços dos repos mantidos | — |
| Repositórios novos | Começo limpo | Perde histórico, mais repos |

## Decisão
Nos dois repositórios: criar a tag `legado-2025` no último commit antigo, remover todo o código e recomeçar. Ficam: `docs/legado/analise.md` e as imagens (`public/assets/*.png`), reaproveitadas como placeholders.

## Consequências
- Positivas: base limpa na stack escolhida; o legado continua consultável pela tag.
- Negativas: nenhuma relevante.
- Gatilho de revisão: —

## Referências
- ADR 0004
