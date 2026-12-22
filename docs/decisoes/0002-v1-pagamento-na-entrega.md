# 0002: v1 sem pagamento online (paga na entrega ou na retirada)
Data: 2026-12-21
Status: substituída por 0005
Decidido por: Matheus (como representante do dono da loja)

## Contexto
O objetivo do dono é fugir das taxas dos apps de delivery. Um gateway de pagamento também cobra por transação e exige integração, conta e conciliação. Por outro lado, há o risco de o cliente pedir e sumir ("calote de pedido") quando nada é pago antecipadamente.

## Opções consideradas
| Opção | Prós | Contras | Custo | Saída/migração |
|---|---|---|---|---|
| **Pagar na entrega/retirada** (Pix, cartão na maquininha, dinheiro) | Zero taxa nova, zero integração, entrega rápida | Risco de no-show; motoboy precisa da maquininha | R$ 0 | Base para adicionar pré-pagamento depois |
| Pix estático com QR gerado pelo app (chave da loja, sem gateway) | Sem taxa de gateway; dinheiro antes do preparo | Conferência manual do comprovante pela loja | R$ 0 | Evolui para Pix com confirmação automática |
| Gateway (Pix/cartão online) | Confirmação automática; reduz no-show | Taxa por transação, conta no gateway, mais complexidade | Taxa por venda | Troca de gateway exige reintegração |

## Decisão
Na v1 o cliente monta o pedido, envia para a loja e escolhe **como vai pagar na entrega/retirada** (Pix, cartão, dinheiro com "troco para"). O risco de no-show é mitigado por processo: **a loja aceita ou recusa cada pedido** antes de preparar e tem o WhatsApp do cliente a um clique.

## Consequências
- Positivas: v1 vai ao ar sem dependência financeira externa e sem custo.
- Negativas / dívida assumida: no-show possível; a loja precisa de um entregador com maquininha.
- Gatilho de revisão: no-show recorrente, ou pedido do dono por pré-pagamento. Primeiro candidato: Pix estático com QR (sem gateway); depois, pesquisa de gateways com preços consultados na data.

## Referências
- Conversa com Matheus em 2026-12-21.
