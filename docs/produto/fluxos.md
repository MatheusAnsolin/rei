# Fluxos e rotas: Rei do Açaí (v1)

Status: **proposta** (2026-12-22), para aprovação do Matheus.

Complementa:
- `versoes/v1.0.md` (o que cada tela faz);
- `produto/ux/wireframes.md` (como cada tela se parece);
- `produto/ux/propostas-de-mudanca.md` (melhorias de UX aprovadas no debate, ainda não aplicadas à v1.0). Os itens marcados com † dependem dessas propostas.

Os diagramas são Mermaid: o GitHub desenha direto na página e, localmente, a pré-visualização de Markdown do editor também.

## 1. Forma do produto

- **O que é:** um **web app** (SPA em React, instalável como PWA) aberto por um link. Ninguém baixa nada da loja de apps.
- **Como o cliente chega:**
  - pelo link na **bio do Instagram**;
  - pelo **status/mensagem do WhatsApp**;
  - por um QR impresso no balcão ou no panfleto.
- **Prévia do link:** ao colar o link no WhatsApp ou no Instagram, aparecem foto, nome e descrição (Open Graph)†.
- **Cadastro:** não há conta (ADR 0003). O cliente informa nome e WhatsApp no checkout, e o navegador lembra esses dados para o próximo pedido†.
- **Pagamento na hora:** "Pix agora", com QR e copia e cola, nas duas modalidades e marcado como recomendado. Na **retirada**, também dá para pagar na loja. Na **entrega**, as formas "no recebimento" ficam desligadas por padrão e podem ser ligadas no painel (RN-32).
- **Navegador do Instagram:** o link abre dentro do app do Instagram, num navegador embutido. Tudo precisa funcionar ali:
  - o carrinho persiste em `localStorage`;
  - o Pix copia e cola usa a área de transferência;
  - não há login social nem pop-up.

  O e2e roda num navegador móvel comum. Testar manualmente no Instagram faz parte da demo (CA-44).

## 2. Mapa de rotas (web) e o que cada tela consome da API

O web sempre chama a API por `/api` (Caddy em produção, proxy do Vite em dev). As rotas da loja ficam sob `/loja`, e as chamadas autenticadas, sob `/api/admin/*`.

```mermaid
flowchart LR
  subgraph Cliente["Cliente (sem login)"]
    R1["/ <br/>cardápio"]
    R2["/produto/:id<br/>montagem (folha sobre o cardápio)"]
    R3["/carrinho"]
    R4["/checkout"]
    R5["/pedido/:token<br/>Pix + acompanhamento"]
  end
  subgraph Loja["Loja (/loja, com login)"]
    L0["/loja/login"]
    L1["/loja<br/>fila de pedidos"]
    L2["/loja/pedidos/:id"]
    L3["/loja/cardapio"]
    L4["/loja/configuracoes"]
    L5["/loja/resumo"]
  end
  subgraph API["API (/api)"]
    A1["GET /cardapio<br/>GET /loja/status"]
    A2["GET /cep/:cep<br/>GET /bairros"]
    A3["POST /pedidos"]
    A4["GET /acompanhar/:token"]
    A5["POST /admin/login · /logout<br/>GET /admin/me"]
    A6["GET /admin/pedidos<br/>POST /admin/pedidos/:id/status"]
    A7["/admin/categorias · /produtos<br/>/adicionais (CA-33)"]
    A8["/admin/configuracoes (CA-34)"]
    A9["GET /admin/resumo (CA-37)"]
  end
  R1 --> A1
  R2 --> A1
  R4 --> A2
  R4 --> A3
  R5 --> A4
  L0 --> A5
  L1 --> A6
  L2 --> A6
  L3 --> A7
  L4 --> A8
  L5 --> A9
```

| Rota | Tela | CA | Observação |
|---|---|---|---|
| `/` | Cardápio por categoria, cabeçalho com estado da loja, "Mais pedidos"† e "Pedir de novo"† | CA-15, CA-22† | Fechada: aviso "abre às HH:MM" e checkout bloqueado |
| `/produto/:id` | Montagem: calda → extras → acompanhamentos | CA-16 | Abre como folha sobre o cardápio, mas tem URL própria: o "voltar" do celular fecha a folha e o link pode ser compartilhado |
| `/carrinho` | Itens, quantidades, barra do mínimo†, economia no Pix† | CA-17 | Persistente no navegador |
| `/checkout` | Uma tela: modalidade, dados, endereço por CEP, pagamento | CA-18 | Erros 422 aparecem no campo indicado por `erros[].campo` |
| `/pedido/:token` | Pix (enquanto aguarda) e acompanhamento | CA-19, CA-20 | Link secreto: salvar ou compartilhar; atualiza sozinho |
| `/loja/login` | Login | CA-35 | Cookie httpOnly; limite de tentativas |
| `/loja` | Fila com alerta sonoro e visual | CA-35 | Atualiza a cada 10 s; no celular as colunas viram abas |
| `/loja/pedidos/:id` | Detalhe, ações, WhatsApp, mapa | CA-35 | Os botões vêm de `proximos` da API |
| `/loja/cardapio` | CRUD do cardápio | CA-36 | Ver ADR 0012 |
| `/loja/configuracoes` | Horários, fechar agora, bairros, pagamento, Pix, regras de montagem | CA-36 | |
| `/loja/resumo` | Resumo do dia | CA-37 | Pode ficar como faixa no topo da fila (wireframe) |

## 3. Jornada do cliente com Pix agora

```mermaid
sequenceDiagram
  autonumber
  actor C as Cliente
  participant W as Web app
  participant A as API
  participant L as Painel da loja
  C->>W: abre o link (Instagram/WhatsApp)
  W->>A: GET /cardapio + GET /loja/status
  A-->>W: itens ativos, regras, aberta até 22:00
  C->>W: monta o copo (calda → extras → acompanhamentos)
  W-->>C: preço ao vivo (espelho; o servidor recalcula)
  C->>W: checkout: entrega, CEP, nome, WhatsApp, Pix agora
  W->>A: GET /cep/01001000
  A-->>W: rua, bairro atendido e taxa
  W->>A: POST /pedidos
  alt regra violada
    A-->>W: 422 { message, erros[campo] }
    W-->>C: marca o campo com o erro
  else ok
    A-->>W: 201 código RA-4821, token, total, Pix copia e cola
    W-->>C: /pedido/:token com QR, "Copiar código" e prazo de 20 min
  end
  C->>C: paga no app do banco
  L->>A: GET /admin/pedidos (a cada 10 s)
  A-->>L: RA-4821 aguardando pagamento
  L->>L: confere o extrato
  L->>A: POST status RECEBIDO ("Pix recebido")
  L->>A: POST status ACEITO → EM_PREPARO → SAIU_PARA_ENTREGA
  W->>A: GET /acompanhar/:token (polling)
  A-->>W: status e histórico
  W-->>C: "Saiu para entrega"
```

Na **retirada paga na loja**, o pedido nasce `RECEBIDO` e pula a etapa do Pix. Se o Pix não for confirmado no prazo, a rotina da API marca o pedido como `EXPIRADO` (RN-25) e o cliente vê isso no acompanhamento.

## 4. Ciclo de status do pedido (RN-20)

```mermaid
stateDiagram-v2
  [*] --> AGUARDANDO_PAGAMENTO: Pix agora
  [*] --> RECEBIDO: paga no recebimento
  AGUARDANDO_PAGAMENTO --> RECEBIDO: loja confirma o Pix
  AGUARDANDO_PAGAMENTO --> EXPIRADO: sistema, prazo vencido
  RECEBIDO --> ACEITO
  RECEBIDO --> RECUSADO: com motivo
  ACEITO --> EM_PREPARO
  EM_PREPARO --> SAIU_PARA_ENTREGA: entrega
  EM_PREPARO --> PRONTO_PARA_RETIRADA: retirada
  SAIU_PARA_ENTREGA --> CONCLUIDO
  PRONTO_PARA_RETIRADA --> CONCLUIDO
  CONCLUIDO --> [*]
  EXPIRADO --> [*]
  RECUSADO --> [*]
  CANCELADO --> [*]
  note right of CANCELADO
    A loja cancela, com motivo, de qualquer
    estado em andamento
  end note
```

Já implementado e testado em `api1/src/pedidos/transicoes.ts` (todos os pares de estados, nas duas modalidades).

## 5. Operação da loja

```mermaid
flowchart TD
  A[Abre /loja no celular ou PC do balcão] --> B{Sessão válida?}
  B -- não --> L["/loja/login"] --> C
  B -- sim --> C[Fila: aguardando Pix · novos · em andamento]
  C -->|pedido novo| S[Alerta sonoro + destaque visual]
  S --> D{Forma}
  D -- Pix agora --> P[Confere o extrato → 'Pix recebido']
  D -- paga no recebimento --> E
  P --> E{Aceitar?}
  E -- não --> R[Recusar com motivo]
  E -- sim --> F[Em preparo]
  F --> G{Modalidade}
  G -- entrega --> H[Saiu para entrega → WhatsApp / Abrir no mapa]
  G -- retirada --> I[Pronto para retirada]
  H --> J[Concluído]
  I --> J
  C --> K[Cardápio: esgotar item, preço, destaque†]
  C --> M[Configurações: fechar agora, horários, bairros, Pix]
```

## 6. Do link à infraestrutura (produção, ADR 0009)

```mermaid
flowchart LR
  IG[Bio do Instagram / WhatsApp / QR] --> DNS[reidoacai.com.br]
  DNS --> CADDY[Caddy · HTTPS automático]
  subgraph VPS["VPS único (Docker Compose)"]
    CADDY -->|/| WEB[Arquivos do web · SPA]
    CADDY -->|/api| API[API NestJS]
    API --> PG[(Postgres 17)]
    BK[Backup diário criptografado] --> PG
  end
  API -.-> VIACEP[ViaCEP]
  API -.->|BR Code gerado localmente| PIX[Pix: app do banco do cliente]
```

O domínio do diagrama é ilustrativo: a contratação do domínio e do VPS ainda depende da sua aprovação, por causa do teto de custo.

Na **demo** (CA-44), o mesmo compose roda no seu PC e é publicado por um túnel gratuito da Cloudflare, com URL temporária e QR no terminal.
