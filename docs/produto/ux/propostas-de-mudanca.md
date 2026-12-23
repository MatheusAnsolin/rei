# Propostas de mudança para v1.0 e regras de negócio

Status: **proposta** (aprovada pelo Matheus em 2026-12-22 e 2026-12-23 no debate de UX; ainda **não aplicada**). Quem aplica é a sessão que mantém `docs/versoes/v1.0.md` e `docs/produto/regras-de-negocio.md`. Origem: `benchmark.md`.

## Regras de negócio

| Ação | Id | Texto proposto | Status proposto | Origem |
|---|---|---|---|---|
| Alterar | RN-19 | Acrescentar: "Além do último endereço, o navegador guarda nome e WhatsApp do último pedido para pré-preencher o checkout; o cliente pode limpar esses dados com um toque ('Não é você?')." | confirmada | UX-31 |
| Nova | RN-37 | "O navegador guarda o último pedido enviado (itens e escolhas, sem preços). O cardápio oferece 'Pedir de novo', que leva os itens ao carrinho; preços vêm do cardápio vigente e itens ou adicionais inativos são removidos com aviso." | confirmada | UX-50 |
| Nova | RN-38 | "A loja configura um tempo estimado (faixa em minutos) para entrega e outro para retirada, exibidos no cardápio e no acompanhamento. É estimativa, não compromisso." | confirmada | UX-61 |
| Nova | RN-39 | "A loja pode marcar produtos como destaque (seção 'Mais pedidos' no topo do cardápio, até 3) e adicionais como destaque (selo 'Mais pedido', até 3 por grupo). Escolha manual na v1; automática por vendas fica para depois." | confirmada | UX-02, UX-11 |
| Nova (princípio) | — | No cabeçalho de "Regras de negócio": "Mudanças de preço, taxa, frete ou promoção são decisão do dono e só são propostas com dado de retorno do próprio canal." | confirmada | debate |
| Backlog | — | Acrescentar a "Fora da v1": upgrade de tamanho na montagem (UX-03), uma sugestão 'peça também' no carrinho (UX-04), 'Mais pedidos' automático (UX-12), mix de vendas por produto/tamanho no painel (UX-85), mensagem de WhatsApp pronta por status (UX-82), convite para instalar o PWA (UX-52). | — | benchmark |

> Os números RN-37 a RN-39 estão livres hoje; confirme na hora de aplicar, porque a outra sessão pode ter usado.

## v1.0 (`docs/versoes/v1.0.md`)

| Ação | CA | Mudança proposta |
|---|---|---|
| Alterar | CA-11 `[api]` | `GET /loja/status` também retorna o **horário de fechamento de hoje** e os **tempos estimados** por modalidade (RN-38). Verificação: unitário com relógio fixo. |
| Alterar | CA-10 `[api]` | `GET /cardapio` retorna a flag `destaque` em produtos e adicionais (RN-39). |
| Alterar | CA-33 `[api]` | CRUD aceita `destaque` em produtos e adicionais, com limite de 3 (422 acima disso). |
| Alterar | CA-34 `[api]` | Configurações incluem os tempos estimados de entrega e retirada (RN-38). |
| Alterar | CA-15 `[web]` | Cabeçalho com marca, Instagram, estado "Aberto até HH:MM · Entrega X–Y min" e aviso "Fechamos em N min" (UX-21, UX-70, UX-71); seção "Mais pedidos" no topo; tamanhos do mesmo produto lado a lado (UX-84, sujeito à revisão do cardápio); prévia Open Graph do link (UX-80). |
| Alterar | CA-16 `[web]` | Selo "Mais pedido" nos adicionais em destaque (UX-02). Nenhum extra pago pré-selecionado. |
| Alterar | CA-17 `[web]` | Carrinho mostra "faltam R$ X para o mínimo da entrega" (UX-05) e o total no Pix agora com a economia em reais (UX-41). |
| Alterar | CA-18 `[web]` | Checkout em uma tela (UX-30); pré-preenche nome e WhatsApp além do endereço, com "Não é você? Limpar" (UX-31); `inputmode` e `autocomplete` corretos (UX-32). |
| Alterar | CA-19 `[web]` | No celular, "Copiar código" antes do QR, passos numerados, "Não feche esta tela"; botão "Já paguei" que só muda a mensagem e oferece enviar o comprovante pelo WhatsApp da loja (UX-42, UX-43). |
| Alterar | CA-20 `[web]` | Texto humano por status, previsão de horário, "Falar com a loja", "Salvar link/Compartilhar" e, no status concluído, "Pedir de novo" (UX-60 a UX-63). |
| Novo | CA-22 `[web]` | "Pedir de novo": após enviar um pedido, o último pedido fica no navegador; o cardápio mostra o cartão "Pedir de novo", que monta o carrinho com o cardápio vigente e avisa itens removidos (RN-37). Verificação: e2e-web (pedido → reload → repetir; item esgotado no meio → aviso). |
| Alterar | CA-36 `[web]` | Painel de cardápio marca destaques (estrela) e configurações editam os tempos estimados. |
| Alterar | Fora do escopo | Trocar "Conta de cliente, fidelidade, favoritos, cupons" por "Conta de cliente, fidelidade, favoritos nomeados ligados ao telefone, cupons (o 'pedir de novo' local da RN-37 está dentro)". |

## Vindas do cardápio atual (Matheus, 2026-12-23; detalhes em `cardapio-atual.md`)

| Ação | Onde | Mudança proposta |
|---|---|---|
| Alterar | RN-01 | Categorias da v1.0: **Açaí no copo, Barcas, Roletas** (sai "Sorvetes", até P-UX-03). Milk shake e Fondue entram na v1.1. |
| Alterar | RN-09 e exemplos das RN | O seed usa os produtos, preços, limites e adicionais de `cardapio-atual.md` (preços a confirmar com o dono). Os exemplos que usam "Copo 300 ml = R$ 13,00, limite 3" passam a R$ 14,00, ou ficam marcados como valores fictícios de teste. |
| Alterar | CA-03 `[api]` | O seed carrega o cardápio de `cardapio-atual.md` no lugar do cardápio do legado. |
| Backlog (v1.1) | RN nova | "Grupo de escolha única obrigatória" (sabor do milk shake, chocolate do fondue), necessário para Milk shake e Fondue. |
| Novas perguntas | `docs/perguntas-abertas.md` | P-UX-01 a P-UX-08 de `cardapio-atual.md` (gelatos/cremes, regra da calda, sorvete como produto, sabores do shake e do fondue, roleta × barca, preço do 700 ml e da roleta de 1 kg, nome da loja, validade dos preços). |
| Manter | Glossário/RN-03 | O termo "calda" fica (decisão do Matheus), embora o impresso diga "Coberturas". |

Wireframes de referência: `wireframes.md`. Princípios: `principios-de-ux.md`.
