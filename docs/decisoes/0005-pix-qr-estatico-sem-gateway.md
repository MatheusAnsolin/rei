# 0005: Pix por QR Code sem gateway; pagamento configurável por modalidade
Data: 2026-12-21
Status: substituída por 0008
Decidido por: Matheus

## Contexto
O dono quer zero taxa sobre vendas e teme o cliente que pede entrega e some. A ADR 0002 deixava todo pagamento para a entrega. Os meios de pagamento podem mudar com a operação.

## Opções consideradas
| Opção | Prós | Contras | Custo | Saída/migração |
|---|---|---|---|---|
| Tudo na entrega/retirada (0002) | Simples | No-show em entrega | R$ 0 | — |
| **Pix QR gerado pela API com a chave da loja (BR Code estático com valor e identificador do pedido)** | Sem taxa; dinheiro antes de sair para entrega | Conferência manual do recebimento pela loja | R$ 0 | Troca por Pix com webhook de banco/gateway mantendo o mesmo status |
| Gateway | Confirmação automática | Taxa por venda | Taxa | — |

## Decisão
- **Entrega**: padrão é **Pix antecipado por QR Code**. O pedido nasce `aguardando_pagamento`; a loja confere o recebimento no app do banco e clica "pagamento confirmado". Sem confirmação dentro do prazo configurado, o pedido expira.
- **Retirada**: padrão é **pagar na loja** (Pix, cartão ou dinheiro).
- Quais formas valem para cada modalidade, a chave Pix, o nome do recebedor e o prazo de expiração são **configurações da loja**, editáveis no painel (ADR 0006). Ex.: ligar "cartão na entrega" se houver motoboy com maquininha.

## Consequências
- Positivas: zero taxa; no-show em entrega praticamente eliminado.
- Negativas / dívida assumida: a conferência é manual e depende de a loja olhar o banco; comprovante falso não engana porque a loja confere o extrato, não o print.
- Gatilho de revisão: volume em que a conferência manual atrasa pedidos → avaliar Pix com confirmação automática (API Pix do banco da loja ou gateway).

## Referências
- Manual de Padrões para Iniciação do Pix (Banco Central), BR Code / EMV-MPM.
