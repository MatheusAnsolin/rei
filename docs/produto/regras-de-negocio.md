# Regras de negócio: Rei do Açaí (pedidos online)

> Contexto: loja real Rei do Açaí, do pai do Matheus. Há outras três lojas com o mesmo nome na cidade, de donos independentes (não é franquia formal). Objetivo: canal próprio de pedidos, sem taxas de apps de delivery, e base para fidelização.
>
> Princípio (ADR 0006): **todo valor operacional é configuração da loja**, editável no painel. Os números citados aqui são apenas padrões do seed.
>
> Status das regras: **confirmada** (decisão do Matheus), **recomendada** (decidida pelo Claude por ser de baixo impacto, revisável), **pendente** (depende de informação do dono da loja).

## Cardápio e montagem

| Id | Regra | Origem | Status |
|---|---|---|---|
| RN-01 | O cardápio é dividido em categorias (hoje: Copos, Barcas, Sorvetes), mantidas pela loja. | legado RN-L01 | recomendada |
| RN-02 | Cada produto tem preço base e um limite de adicionais. | legado RN-L02 | recomendada |
| RN-03 | O cliente escolhe no máximo uma calda, opcional e gratuita. | legado RN-L03 | recomendada |
| RN-04 | O limite do produto vale para os **acompanhamentos** (gratuitos). Extras (pagos) **não ocupam o limite** por padrão, para não competir com os grátis e para elevar o ticket médio. Configuração da loja: "extras contam no limite" (padrão: não). A calda não conta. | legado RN-L04 alterada | recomendada (impacto comercial: confirmar com o dono) |
| RN-05 | O mesmo extra ou acompanhamento pode se repetir no máximo 2 vezes no item (configurável). Total de extras por item: máximo configurável (padrão 6). | legado RN-L05 | recomendada |
| RN-06 | Acompanhamentos são gratuitos; extras são cobrados por unidade. | legado RN-L06 | recomendada |
| RN-07 | Preço do item = (preço base + Σ preço do extra × quantidade) × quantidade do item. | legado RN-L07 | recomendada |
| RN-08 | A loja pode pausar um produto ou adicional ("esgotado") sem excluí-lo; ele some do cardápio. | nova | recomendada |
| RN-17 | Na montagem, a ordem é: calda → **extras** → acompanhamentos. Extras aparecem com preço e, se houver, foto; a ordem dos itens dentro de cada grupo é definida pela loja. | Matheus | confirmada |
| RN-18 | O produto principal (copo/barca/sorvete) é o centro do cardápio; extras e acompanhamentos existem para aumentar o ticket médio. | Matheus | confirmada |
| RN-09 | Cardápio real (produtos, preços, limites, imagens) vem da loja; o `db.json` do legado é só seed de desenvolvimento. | nova | **pendente** |

## Pedido

| Id | Regra | Origem | Status |
|---|---|---|---|
| RN-10 | **O servidor recalcula todos os preços** a partir do cardápio vigente; valores enviados pelo navegador são ignorados. | dívida do legado | recomendada |
| RN-11 | Preços e escolhas ficam congelados no pedido; mudar o cardápio não altera pedidos existentes. | legado RN-L09 | recomendada |
| RN-12 | Modalidade: **entrega** (exige endereço) ou **retirada** na loja. | legado RN-L10 | confirmada |
| RN-19 | Endereço de entrega: CEP (autopreenche rua e bairro via ViaCEP), número, complemento e referência opcionais. O bairro precisa estar na lista atendida; se o ViaCEP falhar ou não casar, o cliente escolhe o bairro na lista. O último endereço fica salvo no navegador. | ADR 0010 | recomendada |
| RN-13 | Total = Σ itens + taxa de entrega (só na entrega). | legado RN-L08 alterada | recomendada |
| RN-14 | A área de entrega é uma lista de bairros atendidos, cada um com sua taxa; pedido mínimo configurável. Bairro fora da lista não pode pedir entrega. | nova | recomendada (valores **pendentes**) |
| RN-15 | Pedidos só são aceitos no horário de funcionamento (por dia da semana, fuso `America/Sao_Paulo`) e se a loja não estiver "fechada agora" manualmente. Fora disso o app mostra "fechado" e o próximo horário. | nova | recomendada (horários **pendentes**) |
| RN-16 | O carrinho fica no navegador e sobrevive a recarregar a página. | legado RN-L16 alterada | recomendada |

## Ciclo de status do pedido

| Id | Regra | Origem | Status |
|---|---|---|---|
| RN-20 | Estados: `aguardando_pagamento` (só pagamento antecipado) → `recebido` → `aceito` → `em_preparo` → `saiu_para_entrega` ou `pronto_para_retirada` → `concluido`. Saídas: `expirado` (Pix não confirmado no prazo), `recusado` (a partir de `recebido`, com motivo) e `cancelado` (pela loja, antes de `concluido`, com motivo). | legado RN-L11 resolvida | recomendada |
| RN-21 | **A loja aceita ou recusa cada pedido** antes de preparar. Recusa exige motivo curto. | nova | confirmada |
| RN-24 | Pedido com "Pix agora" (entrega ou retirada) só passa a `recebido` quando a loja marca "pagamento confirmado" após conferir o extrato. | ADR 0008 | confirmada |
| RN-25 | Pedido em `aguardando_pagamento` expira após o prazo configurado (padrão do seed: 20 min). | ADR 0008 | recomendada |
| RN-26 | Toda mudança de status guarda data/hora e quem mudou (histórico do pedido). | nova | recomendada |
| RN-22 | O cliente acompanha o status por um link com identificador não adivinhável. | ADR 0003 | confirmada |
| RN-23 | A loja é avisada de pedido novo com alerta sonoro e visual no painel. | nova | recomendada |

## Cliente e pagamento

| Id | Regra | Origem | Status |
|---|---|---|---|
| RN-30 | Sem conta de cliente: nome e WhatsApp por pedido; CPF não é coletado. | ADR 0003 | confirmada |
| RN-31 | O telefone é guardado normalizado (E.164) para identificar o cliente em versões futuras. | ADR 0003 | recomendada |
| RN-32 | "Pix agora" (QR no checkout) disponível em **entrega e retirada**, exibido primeiro e marcado como recomendado. Formas "no recebimento" (Pix, cartão, dinheiro) são configuradas por modalidade. Padrão do seed: entrega = só Pix agora; retirada = Pix agora, ou Pix/cartão/dinheiro na loja. | ADR 0008 | confirmada |
| RN-36 | Desconto para "Pix agora" em % configurável (padrão 0%), aplicado sobre os itens (não sobre a taxa de entrega), arredondado para baixo ao centavo. | ADR 0008 | recomendada |
| RN-34 | O QR Pix é gerado pela API com a chave Pix, o nome e a cidade do recebedor configurados, o valor exato do pedido e o código do pedido como identificador. Também é exibido o "Pix copia e cola". | ADR 0008 | confirmada |
| RN-35 | Pagamento em dinheiro aceita "troco para", que deve ser maior ou igual ao total. | nova | recomendada |
| RN-33 | A loja abre o WhatsApp do cliente a um clique a partir do pedido. | nova | recomendada |

## Acesso

| Id | Regra | Origem | Status |
|---|---|---|---|
| RN-40 | Só a loja tem login (papel `admin`). Entregador como usuário fica para depois. | legado RN-L12 alterada | recomendada |

## Fora da v1 (backlog)

- Cartão fidelidade digital e "combinação favorita" com pedido em um clique (v2, chave = telefone).
- Cupons de desconto (legado RN-L14).
- Pix com confirmação automática (API Pix do banco ou gateway), ADR 0008.
- Entregador com app/painel próprio.
- Notificação ao cliente por WhatsApp automático (hoje: link de acompanhamento).
- Multi-loja (oferecer às outras três lojas): fora de escopo; exigirá ADR.

## A confirmar com o dono (não bloqueia o desenvolvimento: tudo é configuração)

- Cardápio real, preços e limites; horários; bairros atendidos e taxas; pedido mínimo; chave Pix da loja.
- Disponibilidade de entregador com maquininha (para ligar "cartão na entrega").

## Exemplos (entrada → resultado esperado)

Cardápio do seed: Copo 300 ml = R$ 13,00, limite 3; extra Morango = R$ 5,00; KitKat = R$ 4,00; taxa do bairro Centro = R$ 5,00; pedido mínimo R$ 15,00.

| Regra | Entrada | Resultado |
|---|---|---|
| RN-03 | Copo 300 ml com caldas Chocolate e Morango | 422 "Escolha no máximo uma calda" |
| RN-04 | Copo 300 ml (limite 3) com 4 acompanhamentos | 422 "Limite de 3 acompanhamentos" |
| RN-04 | Copo 300 ml com 3 acompanhamentos + 2 Morango (extras não contam, padrão) | Aceito |
| RN-05 | Barca com 3× Granola | 422 "Máximo de 2 por adicional" |
| RN-07 | 2× Copo 300 ml com 1 Morango + 1 KitKat + 1 Granola | (1300 + 500 + 400) × 2 = R$ 44,00 |
| RN-10 | Mesmo item enviado com `total: 0` | Total gravado R$ 44,00; o campo do cliente é ignorado |
| RN-13/14 | Item de R$ 13,00, entrega no Centro | 422 "Pedido mínimo para entrega: R$ 15,00" |
| RN-13 | Itens R$ 44,00, entrega no Centro | Total R$ 49,00 |
| RN-14 | Entrega num bairro fora da lista | 422 "Não entregamos neste bairro" |
| RN-15 | Pedido às 22:05 de terça, horário 14:00–22:00 | 422 "Loja fechada, abre quarta às 14:00" |
| RN-24/25 | Pedido de entrega com Pix criado às 19:00, prazo 20 min, sem confirmação | Às 19:21 o status é `expirado` |
| RN-32 | Entrega com "dinheiro" quando a entrega só permite Pix agora | 422 "Forma de pagamento indisponível para entrega" |
| RN-36 | Itens R$ 44,00 + entrega R$ 5,00, Pix agora com 5% de desconto | Desconto R$ 2,20; total R$ 46,80 |
| RN-19 | CEP cujo bairro do ViaCEP é "Centro" e a loja atende "centro" | Bairro casado; taxa do Centro |
| RN-35 | Total R$ 32,00, dinheiro, troco para R$ 30,00 | 422 "Troco deve ser maior ou igual ao total" |
| RN-20 | Loja tenta `concluido` num pedido `recebido` | 409 "Transição inválida" |
