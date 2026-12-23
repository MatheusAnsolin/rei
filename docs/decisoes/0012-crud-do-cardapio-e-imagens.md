# 0012: CRUD do cardápio no painel e imagens na v1
Data: 2026-12-22 (aceita em 2026-12-23)
Status: aceita
Decidido por: Matheus

## Contexto
O CA-33 pede que a loja mantenha pelo painel categorias, produtos, caldas, extras e acompanhamentos, com:
- ativo/esgotado (RN-08);
- ordem de exibição (RN-17);
- a garantia de que mudar um preço não altera pedidos já feitos (RN-11).

As propostas de UX aprovadas (`produto/ux/propostas-de-mudanca.md`, RN-39) acrescentam marcar até 3 destaques por grupo.

Duas forças pesam aqui:
- **Simplicidade e custo R$ 0:** um VPS único, com backup do banco.
- **Autonomia da loja:** o seu pai precisa trocar preço, esgotar um item ou incluir um sabor novo sem depender de deploy.

Já existe hoje:
- o pedido guarda nome e preço **congelados** em `itens_pedido` e `itens_adicionais`. Editar o cardápio não reescreve pedidos;
- toda rota `/admin/*` exige a sessão da loja (CA-30).

## Opções consideradas

### A. Remoção de itens
| Opção | Prós | Contras |
|---|---|---|
| Exclusão física sempre | Simples | Perde o vínculo do pedido com o produto (os relatórios por produto ficam piores); risco de engano sem volta |
| **Só desativar; excluir apenas o que nunca foi vendido** (recomendado) | Não perde histórico; corrige o erro de cadastro recém-criado | Itens antigos acumulam: a tela filtra "arquivados" |

### B. Imagens
| Opção | Prós | Contras | Custo | Saída |
|---|---|---|---|---|
| **Galeria fixa no app** (recomendado na v1): a loja escolhe entre as imagens que vêm no web (`/img/*.png`) ou fica sem foto | Zero infraestrutura nova; nada a fazer backup | Foto nova exige um deploy do web | R$ 0 | Trocar por upload sem mudar o modelo (o campo continua `imagemUrl`) |
| Upload pelo painel para um volume do VPS | Autonomia total | Validar tipo e tamanho, redimensionar, incluir o volume no backup, servir pelo Caddy | R$ 0 (disco do VPS) | Migrar para armazenamento S3-compatível depois |
| Armazenamento externo (S3/R2) | Escala e CDN | Conta nova, chaves, risco de cobrança | Free tier, com risco | — |
| Link de serviço de fotos (ex.: Google Fotos) | A loja já usa o celular para fotografar | O link de compartilhamento abre uma página, não a imagem; o endereço direto da imagem não é oficial e pode parar de funcionar; desde 2025 a API do Google Fotos só dá acesso a fotos criadas pelo próprio app | R$ 0 | — |

## Decisão
Aceita pelo Matheus em 2026-12-23: **galeria fixa na v1, já arquitetada para trocar por upload sem migração**. Hoje a maioria das fotos será placeholder.

### Rotas da API, todas sob `/admin`, com sessão
| Recurso | Rotas |
|---|---|
| Categorias | `GET/POST /admin/categorias`, `PATCH/DELETE /admin/categorias/:id` |
| Produtos | `GET/POST /admin/produtos`, `PATCH/DELETE /admin/produtos/:id` |
| Adicionais | `GET/POST /admin/adicionais?tipo=CALDA\|EXTRA\|ACOMPANHAMENTO`, `PATCH/DELETE /admin/adicionais/:id` |
| Ordem | `PUT /admin/{categorias\|produtos\|adicionais}/ordem` com `{ ids: [...] }` na nova ordem (dentro da categoria ou do tipo) |

### Regras
1. **Listagem:** no painel, inclui os inativos, ao contrário do `GET /cardapio`, que só mostra os ativos.
2. **`PATCH` parcial:** os DTOs reaproveitam a validação do `POST`. Validações:
   - preço inteiro ≥ 0 em centavos;
   - acompanhamento e calda com preço 0 (RN-06);
   - limite de acompanhamentos ≥ 0;
   - nome único dentro do tipo, senão 409;
   - `imagemUrl` é `null` ou um caminho no formato `/img/<nome>.(webp|png|jpg)`; senão 422.
3. **`DELETE`:**
   - permitido só para item que nunca apareceu em pedido;
   - caso contrário, 409 "Já foi vendido: desative em vez de excluir";
   - categoria só sai se estiver vazia.
4. **Destaque†:** no máximo 3 produtos em destaque e 3 adicionais por tipo; acima disso, 422.
5. **Cache:** o cardápio público não tem cache no servidor. O web invalida o cache do TanStack Query ao salvar, e o cliente vê a mudança na próxima carga ou em até 30 s.
6. **Imagens:** galeria fixa na v1. O upload pelo painel fica para a v1.1, se a loja pedir com frequência. Ver a seção seguinte.

### Imagens: onde ficam hoje e como chegar ao upload
**Na v1, a imagem não fica no banco nem na API.** Os arquivos vivem no web (`rei/public/img/`), entram no build e são servidos como estáticos pelo mesmo Caddy que serve a SPA. O banco guarda só o **endereço** (`produtos.imagem_url` e `adicionais.imagem_url`, já existentes), por exemplo `/img/acai-300.webp`.

Três escolhas deixam a troca por upload barata:
1. **O banco guarda um endereço, nunca o arquivo.** Na v1 o endereço aponta para a galeria; com upload passa a apontar para `/uploads/<hash>.webp`; com armazenamento externo, para uma URL `https://`. **Nenhuma migração de banco** em nenhum dos casos.
2. **A galeria é descrita pelo próprio web:** um `public/img/galeria.json` lista `{arquivo, descricao}` e alimenta o seletor do painel. A API só valida o formato do caminho, então incluir foto na galeria é mexer em um repositório só.
3. **O web nunca monta o caminho da imagem:** um componente `ImagemItem` recebe a `imagemUrl` como veio da API, define `width`/`height` e `loading="lazy"` e cai no placeholder quando é `null` ou falha ao carregar.

Caminho para o upload (v1.1, gatilho abaixo):
| Peça | Mudança |
|---|---|
| API | `POST /admin/imagens` (multipart): valida tipo e tamanho (até 5 MB), converte para WebP 800 px, grava num volume com nome por hash do conteúdo e devolve o endereço. A validação de `imagemUrl` passa a aceitar `/uploads/...` |
| Infra | volume `uploads` no Compose, servido pelo Caddy em `/uploads` com cache longo; o volume entra no backup criptografado |
| Web | o seletor ganha "Enviar foto" ao lado da galeria |
| Banco | nada |

Link externo (Google Fotos e afins) **não** entra: o endereço não é estável (ver a tabela B). Se um dia fizer sentido, basta aceitar `https://` na validação, com a lista de domínios permitidos.


### Web (`/loja/cardapio`)
- Um padrão único de "lista por grupo + formulário lateral" para os três recursos.
- O seletor de imagem lê `public/img/galeria.json` e mostra miniaturas.
- A ordem muda arrastando, com botões ↑/↓ como alternativa acessível.
- "Esgotar" fica a um toque na própria lista, sem abrir o formulário.

### Verificação (e2e-api)
- CRUD de cada recurso.
- 401 sem sessão.
- 409 em nome duplicado e na exclusão de item já vendido.
- **Alterar o preço do Copo 300 ml e conferir que um pedido anterior mantém o valor antigo, enquanto um pedido novo usa o novo.**
- A ordem salva aparece no `GET /cardapio`.
- 422 para `imagemUrl` fora do formato (ex.: `https://...` ou `../x.png`).
- No e2e do web (CA-15): as imagens do cardápio semeado carregam sem 404.

## Consequências
- **Positivas:**
  - histórico de vendas íntegro para o resumo do dia (CA-37) e para o mix de vendas (v1.1);
  - nenhuma infraestrutura nova na v1.
- **Negativas e dívida assumida:**
  - foto nova depende de deploy do web (aceitável: hoje quase tudo é placeholder);
  - itens arquivados acumulam na tabela (filtrados na tela).
- **Gatilhos de revisão:**
  - a loja pedir fotos novas mais de uma vez por mês → upload (opção B2);
  - mais de uma loja usar o sistema → rever o modelo (multi-loja exige ADR própria).

† Depende da aplicação das propostas de UX na v1.0 (RN-39).
