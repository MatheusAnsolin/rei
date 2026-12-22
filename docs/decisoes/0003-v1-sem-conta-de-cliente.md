# 0003: v1 sem conta de cliente (nome + WhatsApp no checkout)
Data: 2026-12-21
Status: aceita
Decidido por: Matheus

## Contexto
O web app precisa de atrito mínimo: sem download e sem cadastro. Contas aumentam a desistência e a coleta de dados pessoais (LGPD). O legado exigia CPF, e-mail e senha.

## Opções consideradas
| Opção | Prós | Contras | Custo | Saída/migração |
|---|---|---|---|---|
| **Sem conta**: nome + WhatsApp por pedido, acompanhamento por link | Mínimo atrito e mínimo dado pessoal | Sem histórico nem fidelidade | R$ 0 | Telefone vira chave natural para fidelidade na v2 |
| Conta com login | Histórico, favoritos, fidelidade | Atrito, senha, recuperação de acesso | R$ 0 | — |

## Decisão
Cliente não tem conta na v1. Só a **loja** (admin) faz login. O telefone (WhatsApp) é guardado normalizado, para servir de identificador no cartão fidelidade e na "combinação favorita" da v2. CPF não é coletado.

## Consequências
- Positivas: checkout curto; menos dado sensível.
- Negativas / dívida assumida: o acompanhamento do pedido depende de um link com id não adivinhável.
- Gatilho de revisão: início da v2 (fidelidade, pedido em um clique).

## Referências
- `docs/legado/analise.md` (RN-L13)
