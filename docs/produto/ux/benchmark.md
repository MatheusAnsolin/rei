# Benchmark de UX: práticas que aumentam o faturamento em delivery

Status: **decidido** (Matheus, 2026-12-22 e 2026-12-23). A coluna "Decisão" registra o que foi aprovado; vazio = segue a versão sugerida, sem decisão formal. Cardápio atual analisado em `cardapio-atual.md`.

## Como ler

- **Impacto**: efeito esperado em ticket médio (T) ou conversão/recompra (C). Alto / Médio / Baixo. É estimativa qualitativa: os números públicos do setor vêm quase todos das próprias plataformas, sem metodologia aberta (ver "Evidências").
- **Esforço**: P (horas, só web), M (web + campo/config na API), G (regra nova, tela nova ou integração).
- **Encaixe**: compatível com as regras atuais (OK), exige mudança de regra (RN) ou de escopo (Escopo), ou conflita com a visão (Conflita).
- **Versão sugerida**: v1.0 (agora), v1.1 (logo após ir ao ar), v2 (com fidelidade, telefone como chave) ou Descartar.

## Contexto que muda a conta

1. **Cardápio pequeno e montável.** Açaí é um produto com poucos itens principais (copo, barca, sorvete) e muitos adicionais. O dinheiro está na montagem, não na navegação: a maior alavanca é a tela de montagem, não carrosséis de "você também pode gostar".
2. **Tráfego vem de quem já conhece a loja** (bio do Instagram, WhatsApp, cliente que migra do iFood). Prova social de marketplace (nota, ranking) pesa menos; confiança vem da marca local.
3. **Produto de hábito.** Açaí é pedido de forma recorrente e quase sempre "do mesmo jeito". Recompra rápida vale mais aqui do que em pizza ou hambúrguer.
4. **Sem conta e sem gateway.** Tudo que depende de identificar o cliente no servidor fica para a v2; o que dá para fazer **no próprio navegador** (localStorage) cabe antes.
5. **Pix sem taxa é margem.** Cada pedido que sai do iFood economiza a comissão; o desconto Pix pode ser financiado por parte dessa economia.

## Práticas avaliadas

### A. Upsell e cross-sell na montagem e no carrinho

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-01 | Extras pagos antes dos grátis, com foto e preço (já é RN-17) | iFood/Anota AI (grupos de complementos ordenados) | Alto T | — | OK | v1.0 (já previsto) | — |
| UX-02 | Selo "Mais pedido" em até 3 extras, marcado pela loja no painel (sem dados ainda; vira automático depois) | iFood, Uber Eats ("Popular") | Médio T | M (flag `destaque` no adicional) | RN (nova) | v1.0 | **Aprovada** v1.0 |
| UX-03 | Upgrade de tamanho na montagem: "Por + R$ 4,00 leve 500 ml", mantendo as escolhas | McDonald's, Burger King, Starbucks | Alto T | G (relação entre tamanhos + migrar escolhas) | RN (nova) | v1.1 | |
| UX-04 | Uma única sugestão de cross-sell no carrinho, curada pela loja ("Leva também: Sorvete 2 bolas") | DoorDash/Uber Eats (recomendam sugestão ligada ao item, não carrossel genérico) | Médio T | M (lista "peça também" na config) | RN (nova) | v1.1 | |
| UX-05 | Barra de progresso do pedido mínimo: "Faltam R$ 3,00 para o mínimo da entrega" com atalho para extras | iFood, Rappi | Médio T, Médio C | P (dados já existem) | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-06 | Frete grátis acima de um valor ("entrega grátis acima de R$ 40") | iFood, Rappi, Uber Eats | Alto T | M (regra de taxa) | RN (nova; impacto na margem: decisão do dono) | v1.1 | **Não proposta** (Matheus): muda o modelo de negócio; só volta com dado concreto de retorno |
| UX-07 | Modal "Quer adicionar...?" antes de finalizar | Domino's, Burger King | Baixo/negativo C | P | OK | Descartar (atrito; UX-04 cumpre o papel sem interromper) | **Descartada** (Matheus) |
| UX-08 | Extras pagos pré-selecionados | vários | Curto prazo T, perde confiança | P | Conflita (padrão enganoso; CDC) | Descartar | **Descartada** (Matheus) |

### B. Combos e "mais pedidos"

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-10 | Combos como **produtos normais** do cardápio (ex.: "Dupla 2× 500 ml", com limite e preço próprios), sem regra nova | Goomer, Anota AI, iFood | Médio T | Zero (é cadastro) | OK | v1.0 (depende do dono querer) | |
| UX-11 | Seção "Mais pedidos" no topo do cardápio (1 a 3 produtos), escolhidos pela loja | iFood (carros-chefe no topo), Goomer | Médio C | M (flag `destaque` no produto) | RN (nova) | v1.0 | **Aprovada** v1.0 |
| UX-12 | "Mais pedidos" automático pelos dados de vendas | iFood, Rappi | Médio C | M | OK | v1.1 (precisa de volume) | |
| UX-13 | Combo dinâmico com desconto ("2º copo com 20% off") | Domino's, McDonald's | Alto T | G (motor de promoções) | Escopo (cupons/promos estão fora) | v2 | |

### C. Prova social

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-20 | Avaliações e nota | iFood, Rappi, Uber Eats | Alto C em marketplace; baixo aqui | G | Conflita (visão: sem avaliações) | Descartar na v1 | **Descartada** (Matheus) |
| UX-21 | Cabeçalho de marca: logo, foto real da loja, link do Instagram, bairro e "Retirada na Rua X" | apps próprios, Goomer | Médio C (confiança de link novo) | P | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-22 | Contadores ("123 pedidos hoje") | alguns marketplaces | Baixo; risco de soar falso com pouco volume | P | OK | Descartar | **Descartada** (Matheus) |

### D. Atrito do checkout sem conta

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-30 | Checkout em **uma tela** com seções (modalidade → dados → endereço → pagamento), botão fixo com total | Uber Eats, DoorDash, Baymard | Alto C | P | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-31 | Lembrar **nome e WhatsApp** no navegador, além do endereço (RN-19 só lembra endereço) | todos os apps (via conta) | Alto C na 2ª compra | P | RN-19/RN-30 (ampliar o que fica no navegador) | v1.0 | **Aprovada** v1.0 |
| UX-32 | Teclado certo e autocomplete (`inputmode="numeric"` em CEP/telefone, `autocomplete="name"`, `tel-national`, `postal-code`) | Baymard | Médio C | P | OK | v1.0 (princípio) | **Aprovada** v1.0 (detalha CA) |
| UX-33 | Validação no campo, no blur, com mensagem da API no lugar certo (já é CA-18) | Baymard | Médio C | — | OK | v1.0 (já previsto) | |
| UX-34 | Login/conta opcional | iFood, apps de rede | — | G | Conflita (ADR 0003) | v2 (com fidelidade) | |

### E. Incentivo ao Pix

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-40 | "Pix agora" primeiro e marcado como recomendado, com desconto visível (já RN-32/RN-36) | e-commerce BR | Alto C para Pix | — | OK | v1.0 (já previsto) | |
| UX-41 | Mostrar a economia **antes** do checkout: "No Pix: R$ 41,80 (economize R$ 2,20)" no carrinho | Mercado Livre, lojas BR | Médio C para Pix | P | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-42 | Tela Pix ensinando o caminho: botão grande "Copiar código", passos "abra o app do banco → Pix → copia e cola", aviso "não feche esta tela" | Mercado Pago, Nubank checkout | Alto C (reduz expiração) | P | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-43 | Botão "Já paguei" que só muda a mensagem ("Aguardando a loja confirmar") e oferece "enviar comprovante no WhatsApp" | lojas pequenas BR | Médio C (reduz ansiedade e acelera a conferência) | P (link wa.me com texto pronto) | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |

### F. Recompra

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-50 | "Pedir de novo" o **último pedido**, guardado no navegador (sem conta); os preços são recalculados pela API e itens esgotados são avisados | Starbucks, McDonald's, iFood ("Peça de novo") | Alto C na recompra | M (web; reaproveita `POST /pedidos`) | Escopo ("favoritos" está fora da v1; isto é mais leve: sem servidor) | v1.0 ou v1.1 | **Aprovada** v1.0 |
| UX-51 | Combinação favorita nomeada e pedido em um clique, ligada ao telefone | Starbucks | Alto C | G | Escopo | v2 (já previsto) | |
| UX-52 | Convite para instalar o PWA ("Adicionar à tela inicial") depois do 1º pedido concluído | Starbucks, apps de rede | Médio C | P | OK (CA-41 já pede PWA instalável) | v1.1 | |
| UX-53 | Cartão fidelidade (carimbos por pedido) | Anota AI, Goomer, Starbucks | Alto C | G | Escopo | v2 (já previsto) | |

### G. Tela de acompanhamento

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-60 | Linha do tempo com o passo atual em destaque e texto humano por status ("Seu açaí está sendo montado") | Domino's Tracker | Médio C (confiança, menos "cadê meu pedido?") | P | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-61 | **Tempo estimado** por modalidade, configurado pela loja ("Entrega em 40–60 min") | todos | Alto C | M (2 campos de config) | RN (nova config) | v1.0 | **Aprovada** v1.0 |
| UX-62 | Botão "Falar com a loja" (WhatsApp da loja) e "Pedir de novo" ao concluir | iFood, Rappi | Médio C | P | OK (+ UX-50) | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-63 | Avisar que o link é o comprovante: "Salve este link" + botão compartilhar | apps próprios | Baixo | P | OK | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-64 | Localização do entregador no mapa | Uber Eats, iFood | Médio | G | Escopo (sem entregador como usuário) | v2+ | |

### H. Urgência e horário

| Id | Prática | Quem faz | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|---|
| UX-70 | Cabeçalho com estado real: "Aberto até 22:00 · Entrega 40–60 min" ou "Fechado · abre amanhã às 14:00" | todos | Alto C | P/M (`/loja/status` precisa do horário de fechamento) | OK (detalhe de CA-11/CA-15) | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-71 | Aviso perto de fechar: "Fechamos em 20 min" | iFood | Baixo/médio C | P | OK | v1.0 (junto com UX-70) | **Aprovada** v1.0 (detalha CA) |
| UX-72 | Cardápio navegável com a loja fechada (só o checkout bloqueia; já CA-15) | iFood | Médio C | — | OK | v1.0 (já previsto) | |
| UX-73 | Agendar pedido para quando abrir | iFood, Rappi | Médio C | G | Escopo | v2 | |
| UX-74 | Escassez artificial ("só hoje", "últimas unidades") | vários | — | P | Conflita (confiança) | Descartar | **Descartada** (Matheus) |

### I. Canal e aquisição (fora da tela, mas decidem o volume)

| Id | Prática | Impacto | Esforço | Versão | Decisão |
|---|---|---|---|---|---|
| UX-80 | Prévia bonita do link (Open Graph: imagem, título, descrição) no WhatsApp e Instagram | Médio C | P | v1.0 | **Aprovada** v1.0 (detalha CA) |
| UX-81 | Bilhete/QR na sacola dos pedidos do iFood: "Peça direto e pague menos no Pix" (usa o desconto Pix como alavanca, sem cupom) | Alto (migração de canal) | Zero de código | Ação do dono ao ir ao ar | |
| UX-82 | Mensagem pronta de WhatsApp por status no painel (botão do RN-33 já abre a conversa com texto: "Seu pedido RA-1234 saiu para entrega") | Médio C | P | v1.1 | |
| UX-83 | Painel mostrando os extras mais vendidos e a taxa de conversão de extras (complementa CA-37) | Médio T (a loja ajusta a ordem) | M | v1.1 | |

### J. Estratégia de preço por tamanho (vinda do debate)

A loja já usa **preço-âncora** (efeito chamariz): o copo médio tem preço propositalmente próximo do maior, para o cliente enxergar vantagem em levar o grande. A UX deve deixar essa comparação visível, e o painel deve medir se funciona.

| Id | Prática | Impacto | Esforço | Encaixe | Versão | Decisão |
|---|---|---|---|---|---|---|
| UX-84 | Tamanhos do mesmo produto **lado a lado** no cardápio e na montagem, para a comparação de porção × preço saltar aos olhos (sem texto de "isca") | Alto T | P | OK (organização do cardápio) | v1.0 | **Aprovada** v1.0 (cartão "500 ml · 4 acompanhamentos · R$ 22,00", sem preço por ml) |
| UX-85 | Painel interno: **mix de vendas por produto e tamanho** e produtos menos pedidos, para validar o preço-âncora (meta: o médio vende pouco e o grande cresce) | Médio T (decisão de preço com dado) | M (agregação na API + tela) | OK (estende CA-37) | v1.1 | **Aprovada** (Matheus): dado de negócio só no painel, nunca para o cliente |

## Decisões do debate (Matheus, 2026-12-22)

1. **Entram na v1.0 com mudança de regra/escopo:** UX-50 (pedir de novo, local), UX-31 (lembrar nome e WhatsApp), UX-61 (tempo estimado), UX-02 + UX-11 (destaques escolhidos pela loja). Lista de mudanças em `propostas-de-mudanca.md`.
2. **Entram na v1.0 sem regra nova**, como detalhamento dos CAs do web: UX-05, 21, 30, 32, 41, 42, 43, 60, 62, 63, 70, 71, 80.
3. **Modelo de negócio é do dono e só muda com evidência concreta de retorno.** Por isso frete grátis (UX-06) não é proposto, e qualquer prática que mexa em preço, taxa ou promoção precisa vir acompanhada de dado do próprio canal (CA-37, UX-85).
4. **Descartados:** avaliações, contadores, modal de upsell, escassez artificial, extra pré-marcado. Motivo: no canal próprio a vantagem percebida é **porção × preço da própria loja**, não comparação com outras lojas; iscas de marketplace não ajudam e custam confiança.
5. **Cardápio atual** (2026-12-23): vira fonte do seed e da hierarquia (`cardapio-atual.md`); categorias da v1.0 são Açaí no copo, Barcas e Roletas; milk shake e fondue na v1.1; o termo "calda" fica; refazer o impresso está fora do escopo.

## Evidências (com ressalvas)

| Fonte | O que diz | Confiabilidade |
|---|---|---|
| [DoorDash Merchants: How to Increase Order Size](https://merchants.doordash.com/en-us/learning-center/increase-order-size-and-volume) e [12 Proven Ways](https://merchants.doordash.com/en-us/blog/increase-restaurant-revenue) | Upsell ligado ao item converte; carrossel genérico não. Add-ons de baixo valor. Prompts automáticos elevam o ticket em ~3%. Lojas com ≥ 50% do cardápio com foto vendem ~13% mais. | Dado da própria plataforma, sem metodologia |
| [Uber Eats: Effective upselling techniques](https://merchants.ubereats.com/ca/en/resources/articles/effective-upselling-techniques/) | Adicionais ao lado ou abaixo do item principal; uma sugestão de acompanhamento no checkout. | Guia da plataforma |
| [Baymard: Reduce cart abandonment](https://baymard.com/learn/reduce-cart-abandonment) e [guest checkout](https://baymard.com/research-articles/make-guest-checkout-prominent) | 18% abandonam por exigência de conta; opção de convidado escondida é quase tão ruim quanto não ter. | Pesquisa independente |
| [Goomer: ticket médio dos parceiros](https://gironews.com/food-service/goomer-gera-r-4-bilhoes-em-total-de-vendas-e-aumenta-em-15-o-ticket-medio-dos-parceiros-em-2025/) e [cardápio digital +10–25%](https://gironews.com/food-service/estabelecimentos-com-cardapios-digitais-podem-alcancar-de-10-a-25-no-ticket-medio/) | Cardápio digital com "venda sugestiva" eleva o ticket 10–25%. | Autodeclarado |
| [Mercado Pago: desconto no Pix](https://www.mercadopago.com.br/blog/desconto-pagamento-via-pix) e [Nuvemshop: Pix no e-commerce](https://www.nuvemshop.com.br/blog/pix-ecommerce/) | 29% dos lojistas dão desconto no Pix; 40% destes viram mais conversão. Pix ≈ 49% das transações online em 2025. | Fornecedor |
| [Stone: desconto no Pix](https://conteudo.stone.com.br/desconto-no-pix/) | Desconto deve aparecer antes da compra (produto e checkout). | Fornecedor |
| [The Hustle: Domino's Pizza Tracker](https://thehustle.co/originals/how-the-dominos-pizza-tracker-conquered-the-business-world) e [NPR (2026)](https://www.npr.org/2026/09/18/nx-s1-5974101/dominos-pizza-tracker-labor-illusion) | A frustração é a incerteza, não só a espera; status precisa ser honesto. | Jornalismo, qualitativo |
| [Starbucks FY26 Q4 Digital Dashboard](https://s203.q4cdn.com/326826266/files/content_files/FY26-Q4-Digital-IR-Dashboard.pdf) | Pedido pelo app = 33% das transações nos EUA. | Relatório ao investidor |
| [Retrospectiva iFood 2025](https://mercadoeconsumo.com.br/08/12/2025/foodservice/retrospectiva-ifood-2025-brasileiros-pediram-hamburguer-pizza-de-calabresa-e-acai/) | Açaí foi o 3º item mais pedido no iFood em 2025. | Dado da plataforma |

**Lacuna:** não achei documentação pública de Anota AI e Cardápio Web sobre upsell ou "peça de novo"; o comparativo deles foi feito pelo que os apps mostram ao usuário e por material de terceiros. Os números acima servem para priorizar, não para prever faturamento. A medida real vem do CA-37 (ticket médio, % com extras, % Pix) depois de ir ao ar.

## Ferramentas de design

| Opção | Custo | Veredito |
|---|---|---|
| Figma (plano Starter) | Gratuito, mas exige criar conta; limites de arquivos | Não agora. Para um dev solo com shadcn/ui, o protótipo é a própria SPA. |
| Penpot | Open source; nuvem exige conta, self-host é gratuito | Alternativa portátil se um dia precisar mostrar telas ao dono antes de codar. |
| Wireframe ASCII/Mermaid no repo (`wireframes.md`) + a demo por túnel (CA-44) | R$ 0, versionado | **Recomendado**: o dono testa a SPA real no celular. |
