# 0008: Pix no checkout nas duas modalidades, como forma incentivada
Data: 2026-12-22
Status: aceita (substitui 0005)
Decidido por: Matheus

## Contexto
A ADR 0005 previa Pix QR antecipado só para entrega. O dono prefere receber antes, em qualquer modalidade, porque o pagamento antecipado garante o recebimento. A retirada pode continuar sendo paga na loja.

## Opções consideradas
| Opção | Efeito para o cliente | Complexidade | Custo | Reversibilidade |
|---|---|---|---|---|
| Pix QR só na entrega (0005) | Retirada sempre paga no balcão | Baixa | R$ 0 | Alta |
| **Pix QR no checkout nas duas modalidades, destacado como recomendado; demais formas conforme configuração** | Pode pagar na hora em qualquer caso | Baixa (mesmo fluxo) | R$ 0 | Alta (configuração) |

## Decisão
- "Pix agora" (QR gerado pela API, sem gateway) fica disponível no checkout para **entrega e retirada**. Ele aparece **primeiro, marcado como recomendado**, com selo opcional de desconto.
- Pagamento no recebimento continua configurável por modalidade. Padrão do seed: retirada = Pix, cartão ou dinheiro na loja; entrega = só "Pix agora" (cartão/dinheiro na entrega desligados até haver entregador com maquininha).
- **Desconto para Pix** configurável em % (padrão 0%). É a alavanca de incentivo do dono; o valor é decisão comercial dele.
- Todo pedido com "Pix agora" nasce `aguardando_pagamento`, entra na fila da loja só após "pagamento confirmado" e expira no prazo configurado.

## Consequências
- Positivas: mais pedidos pré-pagos; no-show praticamente zero quando o Pix é escolhido.
- Negativas: a conferência manual também passa a valer para a retirada (mais cliques para a loja).
- Gatilho de revisão: conferência manual virar gargalo → Pix com confirmação automática (API Pix do banco).

## Referências
- ADR 0005 (substituída)
