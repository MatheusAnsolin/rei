# Cardápio atual da loja: dados para o seed e diagnóstico

Status: **aprovado** (Matheus, 2026-12-23). Fonte: PDF "Cardápio vertical" (2 páginas, A4), mantido à mão pelo Matheus. O arquivo não é versionado (fica com o Matheus). Os preços podem estar desatualizados: confirmar com o dono antes de abrir em produção (P-01).

Uso deste documento: **fonte do seed** (nomes, categorias, preços, limites) e base da hierarquia do cardápio no app. Refazer o impresso está **fora do escopo**.

## Dados para o seed

### Produtos

| Categoria | Produto | Preço | Limite de acompanhamentos | Versão |
|---|---|---|---|---|
| Açaí no copo | Copo 200 ml | R$ 10,00 | 2 | v1.0 |
| Açaí no copo | Copo 300 ml | R$ 14,00 | 3 | v1.0 |
| Açaí no copo | Copo 400 ml | R$ 18,00 | 3 | v1.0 |
| Açaí no copo | Copo 500 ml | R$ 22,00 | 4 | v1.0 |
| Açaí no copo | Copo 700 ml | R$ 32,00 | 5 | v1.0 |
| Barcas | Barca 500 g | R$ 30,00 | 4 | v1.0 |
| Barcas | Barca 1,2 kg | R$ 55,00 | 5 | v1.0 |
| Barcas | Barca 1,8 kg | R$ 79,90 | 7 | v1.0 |
| Roletas | Roleta 500 g | R$ 25,00 | 4 | v1.0 |
| Roletas | Roleta 1 kg | R$ 50,00 | 5 | v1.0 |
| Milk shake | Copo 300 ml · 400 ml · 500 ml | R$ 14,00 · R$ 16,00 · R$ 19,00 | sabor a definir (P-UX-04) | v1.1 |
| Fondue | Copo 300 ml · 480 ml | R$ 16,00 · R$ 25,00 | frutas fixas (morango, banana, kiwi, abacaxi); chocolate ao leite ou branco | v1.1 |

### Adicionais (copo, barca e roleta)

| Grupo no app (RN-17) | Nome no impresso | Itens | Preço |
|---|---|---|---|
| Calda (1, grátis, RN-03) | Coberturas | Açaí, Caramelo, Chocolate, Leite condensado, Limão, Menta, Morango, Uva | grátis |
| Extras (pagos, RN-06) | Extras/Adicionais | Bombom 2,00 · Gomas sortidas 2,00 · Leite condensado 2,00 · Bis 3,00 · Kiwi 3,00 · Confete 3,00 · Gotas de chocolate 3,00 · Creme de avelã 3,50 · Creme de Ninho 3,50 · Chocolate cremoso preto 3,50 · Chocolate cremoso branco 3,50 · KitKat 4,00 · Morango 4,00 · Nutella 6,00 · Creme Ovomaltine 6,00 | em R$ |
| Acompanhamentos (grátis, até o limite) | Acompanhamentos | Aveia, Paçoca, Banana, Granola, Abacaxi, Sorvetes, Sucrilhos, Granulado, Amendoim, Ovomaltine, Coco ralado, Leite em pó, Farinha láctea, Flocos de arroz, Cereal crocante, Canudos waffer, Cereal ChocoBoll | grátis |
| Acompanhamentos (padrão até P-UX-01) | Gelatos/cremes | Manga, Paçoca, Cupuaçu, Maracujá, Leite Ninho, Milho verde | grátis |

Notas para quem montar o seed: "Paçoca" aparece como acompanhamento e como gelato, e são itens diferentes ("Paçoca" e "Creme de paçoca"). "Leite condensado" é calda e também extra pago. Mantenha os dois.

## O que confunde no impresso (e como o app resolve)

| # | Problema | Como o app resolve |
|---|---|---|
| C-01 | Dois nomes: "Açaí e Sorvete Ansolin - Maria Goretti" no título, "Rei do Açaí Maria Goretti" no logo e nos perfis | Um nome só no cabeçalho e na prévia do link (UX-21, UX-80); P-UX-07 |
| C-02 | Gelatos/cremes como subcoluna de Acompanhamentos: não diz se são base, acompanhamento ou extra | Padrão: acompanhamento grátis; P-UX-01 |
| C-03 | Coberturas sem regra (quantas, se são grátis) | O título do grupo mostra a regra: "Calda · 1 · grátis" |
| C-04 | Não diz que o extra é pago à parte e não ocupa o limite | Regra no título de cada grupo (RN-04) |
| C-05 | 17 acompanhamentos e 15 extras sem ordem, com os preços misturados | Ordem definida pela loja (RN-17) e destaques (UX-02); subgrupos visuais (frutas, crocantes, doces e pós) na v1.1 |
| C-06 | Roleta × barca sem explicação (roleta de 500 g mais barata que a barca de 500 g) | Descrição curta no produto; P-UX-05 |
| C-07 | "Sorvete" no título, sem produto de sorvete; o seed atual tem a categoria "Sorvetes" | Tirar "Sorvetes" do seed até P-UX-03 |
| C-08 | Unidades misturadas e preços com espaçamento irregular ("14 ,00") | Formato único `R$ 14,00`; a unidade vai no nome |
| C-10 | Milk shake sem sabores; fondue com escolha obrigatória | v1.1, com grupo de escolha obrigatória (ver propostas) |

## Preço-âncora (leitura dos números, sem recomendação de preço)

| Copo | R$ por 100 ml | Acompanhamentos |
|---|---|---|
| 200 ml | 5,00 | 2 |
| 300 ml | 4,67 | 3 |
| 400 ml | 4,50 | **3** ← chamariz: + R$ 4 só pelo volume |
| 500 ml | **4,40** | 4 ← alvo: + R$ 4 dá volume e + 1 acompanhamento |
| 700 ml | 4,57 | 5 ← mais caro por ml que o de 500 |

Barcas: 6,00 / 4,58 / 4,44 por 100 g (desconto por volume coerente). Roletas: 5,00 / 5,00 (sem vantagem para o maior). O mix por tamanho no painel (UX-85, v1.1) vai mostrar se o chamariz funciona e quanto vendem o copo de 700 ml e a roleta de 1 kg (P-UX-06).

## Hierarquia aprovada

```
Cardápio (v1.0)
├─ Mais pedidos (1–3, escolhidos pela loja)   UX-11
├─ Açaí no copo   200 · 300 · 400 · 500 · 700 ml
├─ Barcas         500 g · 1,2 kg · 1,8 kg
└─ Roletas        500 g · 1 kg
   (v1.1: Milk shake, Fondue)
```

- Cada tamanho é um produto (RN-02), em sequência dentro da categoria, com a foto da categoria. Não muda o modelo: é cadastro e ordem.
- Cartão: `500 ml · 4 acompanhamentos · R$ 22,00`. **Sem preço por ml para o cliente**: a vantagem aparece na contagem de acompanhamentos (UX-84).
- Montagem: **calda** → extras → acompanhamentos (RN-17). O termo "calda" fica no app (decisão do Matheus), mesmo com "Coberturas" no impresso.

## Perguntas para o dono (propostas para `docs/perguntas-abertas.md`)

| # | Pergunta | Padrão até a resposta |
|---|---|---|
| P-UX-01 | Gelatos/cremes: são a base do copo (no lugar ou junto do açaí), um acompanhamento que conta no limite, ou um extra? | Acompanhamento grátis, dentro do limite |
| P-UX-02 | Calda: só uma? Sempre grátis? Vale para barca e roleta? | 1, grátis, em copo, barca e roleta (RN-03) |
| P-UX-03 | Existe sorvete como produto, ou "sorvete" é só acompanhamento? | Só acompanhamento |
| P-UX-04 | Milk shake: quais sabores, e aceita adicionais? Fondue: o cliente escolhe as frutas ou só o chocolate? | v1.1; sabor e chocolate em escolha única obrigatória |
| P-UX-05 | Roleta: o que a diferencia da barca, em uma frase? | "Para dividir, acompanhamentos separados" |
| P-UX-06 | Copo de 700 ml mais caro por ml que o de 500, e roleta de 1 kg sem desconto: é intencional? | Mantém os preços |
| P-UX-07 | Nome da loja no app: "Rei do Açaí Maria Goretti" ou "Açaí e Sorvete Ansolin"? | "Rei do Açaí Maria Goretti" (nome dos perfis) |
| P-UX-08 | Os preços deste impresso ainda valem? | Usar no seed; confirmar antes de abrir (P-01) |
