# Análise do legado: `api1` + `rei`

> Data: 2026-12-21. Fonte de requisitos, não de código. Nada do código abaixo entra no projeto novo sem decisão explícita.

## 1. Visão geral

| | `api1` | `rei` (Rei do Açaí) |
|---|---|---|
| O que é | Backend de e-commerce genérico (usuários, categorias, produtos, cupons, pedidos, pagamentos) | Front de pedidos de açaí: cardápio → detalhe → personalização → checkout → confirmação |
| Stack | Node + Express 4 + Sequelize 6 + PostgreSQL, ESM via pacote `esm` | Angular 19 (standalone) + Angular Material, json-server (`db.json`) como API falsa |
| Commits | 2 (nov/2024) | 11 (jun–out/2025) |
| Estágio | **Esboço que não sobe**: `npm run dev` aponta para `src/index.js`, que não existe | **Protótipo navegável** do fluxo de compra do cliente, sem backend real, entrega nem pagamento |
| Testes | Nenhum | Apenas os `.spec.ts` gerados pelo CLI |
| Segredos commitados | Nenhum (`.env` no `.gitignore`) | Nenhum |

Leitura: os dois são **o mesmo produto em metades**. O `api1` modela o lado servidor de uma loja com entrega; o `rei` define o domínio real (açaí montável). O domínio do `rei` é o que importa.

## 2. Entidades e relacionamentos

```mermaid
erDiagram
  USER ||--o{ ADDRESS : possui
  USER ||--o{ ORDER : "faz (cliente)"
  USER ||--o{ ORDER : "entrega (entregador)"
  ORDER }o--|| PAYMENT_METHOD : "pago com"
  ORDER }o--o| COUPON : "usa"
  ORDER }o--o| ADDRESS : "entregue em"
  ORDER ||--|{ ORDER_ITEM : contem
  ORDER_ITEM }o--|| PRODUCT : "de"
  ORDER_ITEM }o--o| CALDA : "com"
  ORDER_ITEM ||--o{ ITEM_EXTRA : "+"
  ORDER_ITEM ||--o{ ITEM_ACOMPANHAMENTO : "+"
  PRODUCT }o--|| CATEGORY : "em"
```

| Entidade | Origem | Campos relevantes |
|---|---|---|
| Produto | `rei/db.json` | categoria, nome, preço base, descrição, `limit` (máx. de adicionais), imagem |
| Categoria | ambos | Copos, Barcas, Sorvetes |
| Calda | `rei/db.json` | nome (8 opções, sem preço) |
| Extra | `rei/db.json` | nome, preço (R$ 2 a R$ 5) |
| Acompanhamento | `rei/db.json` | nome (7 opções, sem preço) |
| Pedido | ambos | itens, total, desconto, status, data, cliente, entregador, endereço, pagamento, cupom |
| Item do pedido | ambos | produto, preço congelado, quantidade, calda, extras, acompanhamentos |
| Usuário | `api1` | username, CPF, nome, telefone, e-mail, hash de senha, papel, carrinho |
| Endereço | `api1` | CEP, UF, cidade, rua, bairro, número/complemento |
| Cupom | `api1` | código, tipo (`percent`), valor, usos restantes |
| Forma de pagamento | `api1` | nome único |

## 3. Fluxos identificados

**F1. Pedido do cliente (`rei`, funcional contra json-server)**
1. Cardápio agrupado por categoria (`/products`).
2. Detalhe do produto (`/product/:id`).
3. Personalização em abas: calda, extras, acompanhamentos (`/customize/:id`), com preço ao vivo.
4. "Confirmar produto" → item vai para o carrinho em memória → checkout.
5. Checkout lista itens; entrega e pagamento são placeholders ("aparecerão aqui").
6. "Confirmar pedido" → `POST /orders` com status `Confirmado` → tela de confirmação com o id.

**F2. CRUD de categorias (`api1`, não executável)**: listar, criar, excluir.

## 4. Regras de negócio candidatas

| Id | Regra (linguagem de negócio) | Evidência | Confiança |
|---|---|---|---|
| RN-L01 | O cardápio é dividido em categorias: Copos, Barcas e Sorvetes. | `rei/db.json` | explícita |
| RN-L02 | Cada produto tem preço base e um **limite de adicionais** (2, 3 ou 4). | `rei/db.json`, `product.interface.ts` | explícita |
| RN-L03 | O cliente escolhe **no máximo uma calda**, opcional e **sem custo**. | `product-customization.component.ts:73` | explícita |
| RN-L04 | O limite do produto vale para a **soma de extras + acompanhamentos**; a calda não conta. | `product-customization.component.ts:78,103,130` | explícita |
| RN-L05 | O mesmo extra ou acompanhamento pode ser repetido **no máximo 2 vezes**. | `product-customization.component.ts:78,103` | explícita |
| RN-L06 | Acompanhamentos são **gratuitos**; extras são **cobrados por unidade**. | `product-customization.component.ts:120-127` | explícita |
| RN-L07 | Preço do item = preço base + Σ(preço do extra × quantidade). | `product-customization.component.ts:120` | explícita |
| RN-L08 | Total do pedido = Σ preço dos itens. Sem taxa de entrega nem desconto no fluxo atual. | `checkout.component.ts:38` | explícita |
| RN-L09 | O preço do produto é **congelado no item do pedido** (mudança de cardápio não altera pedido antigo). | `api1 OrderProductsModel.js` (`price_products`) | explícita |
| RN-L10 | Pedido pode ter **entregador** e **endereço opcional** → sugere entrega **ou** retirada no balcão. | `api1 OrderModel.js` | inferida |
| RN-L11 | Status inicial do pedido: `Confirmado` (front) **vs** `criado` (api). Ciclo de status não definido. | `checkout.component.ts:49`, `OrderModel.js` | contraditória |
| RN-L12 | Papéis de usuário: `admin` e `customer` (entregador seria um usuário referenciado no pedido). | `UserModel.js` | inferida |
| RN-L13 | Cadastro de cliente exige CPF, telefone, e-mail e username únicos. | `UserModel.js` | explícita (mas questionável) |
| RN-L14 | Cupom percentual, com número limitado de usos (padrão 999). | `CupomModel.js` | incerta |
| RN-L15 | Formas de pagamento são cadastráveis (não fixas no código). | `PaymentsModel.js` | inferida |
| RN-L16 | O carrinho é por sessão do navegador (front) **vs** salvo no usuário (api). | `cart.service.ts`, `UserModel.js` (`cart`) | contraditória |

## 5. Problemas e dívidas (não repetir)

**Bugs de dado e confiança**
- **O preço é calculado no navegador e aceito como verdade.** Qualquer cliente pode enviar `totalPrice: 0`. O servidor precisa recalcular tudo.
- **Extras e acompanhamentos são perdidos ao salvar o pedido.** `selectedExtras`/`selectedAcompanhamentos` são `Map`, que vira `{}` em JSON. Prova no `db.json`: pedidos com `selectedExtras: {}` e `totalPrice` acima do preço base (ex.: Copo 200 ml, base 8, total 14). A cozinha não saberia o que montar.
- Pedidos guardam o objeto produto inteiro (com preço divergente: "Copo 300ml" com `price: 8` num pedido e 13 no cardápio).

**Catálogo inconsistente (`db.json`)**
- Barca 500g e Barca 700g com o mesmo preço (R$ 16); Sorvete 1L duplicado (ids 6 e 7).
- Descrição livre divergente do limite ("Três acompanhamentos" vs "até quatro").
- Barcas e Sorvetes sem imagem.

**`api1`**
- `ProductModel.js` é uma cópia do model de pagamento (define a tabela `payments`): produtos nunca existiram.
- Exclusão via `GET`; erros respondem HTTP 200; `deleta` reatribui `const` e o `destroy` está dentro do `if` que retorna antes (nunca executa).
- Schema via `sync({force:true})` comentado, sem migrations; sem autenticação; sem validação de entrada.
- `recuperation` com `expires` não é recurso do Sequelize; token de recuperação sem expiração real.

**`rei`**
- URL da API fixa em `http://localhost:3000`.
- `<button>` dentro de `<a>` no detalhe do produto (botão duplicado, HTML inválido).
- Carrinho em memória: um F5 apaga tudo.
- Testes são só o scaffold.

**LGPD**: exigir CPF para pedir açaí é coleta excessiva sem finalidade clara.

## 6. Ativos reaproveitáveis

- **Cardápio de exemplo** (`db.json`): produtos, caldas, extras com preços, acompanhamentos → seed inicial após correção.
- **Imagens**: `public/assets/acai.png`, `barca.png`, `logo.png`, `placeholder.png`.
- **Fluxo de telas** do cliente e a UX da personalização (abas + contador + preço ao vivo).
- **Design tokens**: `src/app/styles/_variables.css`, `_typography.css`.
- **Modelo relacional** do `api1` como checklist do que um pedido com entrega precisa (endereço, pagamento, cupom, entregador).
