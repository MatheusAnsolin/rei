# Wireframes de baixa fidelidade

Status: **aprovado** (Matheus, 2026-12-23). Largura de referência: 360 px. `[ ]` = botão, `( )` = opção, `▣` = foto. Os ids UX-xx remetem a `benchmark.md`; itens marcados "(v1.1)" não entram na v1.0. Preços de exemplo vêm de `cardapio-atual.md`.

## Cliente

### 1. Cardápio (`/`)

```
┌──────────────────────────────┐
│ ▣ Rei do Açaí   @reidoacai ↗ │  UX-21
│ ● Aberto até 22:00           │  UX-70
│   Entrega 40–60 min          │  UX-61
├──────────────────────────────┤
│ Pedir de novo                │  UX-50
│ Copo 500 ml + Morango…       │
│ R$ 23,00        [Repetir]    │
├──────────────────────────────┤
│ Mais pedidos                 │  UX-11
│ ▣▣▣▣▣▣▣▣  ▣▣▣▣▣▣▣▣           │
│ Copo 500  Barca 1,2 kg       │
├──────────────────────────────┤
│ [Açaí no copo] Barcas Roletas│  abas fixas
│ ▣ 400 ml · 3 acomp.  R$18,00 │  tamanhos em
│ ▣ 500 ml · 4 acomp.  R$22,00 │  sequência UX-84
│ ▣ 700 ml · 5 acomp.  R$32,00 │
│ …                            │
├──────────────────────────────┤
│ [ Ver carrinho · 2 · R$36,00]│  rodapé fixo
└──────────────────────────────┘
```

Fechado: a linha de estado vira faixa `Fechado · abre amanhã às 14:00` e o botão do rodapé fica desabilitado com o mesmo texto.

### 2. Montagem do item (bottom sheet)

```
┌──────────────────────────────┐
│ ▣▣▣▣▣▣ Copo 500 ml    R$22,00│
├──────────────────────────────┤
│ Calda · opcional · grátis    │  RN-03
│ ( ) Chocolate ( ) Morango    │
├──────────────────────────────┤
│ Turbine · pago · 2 escolhidos│  RN-17 extras
│ ▣ Morango ★Mais pedido R$5,00│  UX-02
│                  [−] 1 [+]   │
│ ▣ Nutella  ★Mais pedido R$6,00│
│                  [−] 0 [+]   │
├──────────────────────────────┤
│ Acompanhamentos · grátis     │
│ Escolha até 4 · 1/4          │  RN-04
│ Granola [+]  Leite pó [−]1[+]│
├──────────────────────────────┤
│ Por + R$ 10,00 leve 700 ml → │  UX-03 (v1.1)
├──────────────────────────────┤
│ [−] 1 [+]  [Adicionar R$23,00]│
└──────────────────────────────┘
```

### 3. Carrinho

```
┌──────────────────────────────┐
│ Seu pedido                   │
│ 1× Copo 500 ml      R$23,00  │
│   Morango, Granola  [Editar] │
│ ──────────────────────────── │
│ Faltam R$ 3,00 para o mínimo │  UX-05
│ da entrega ▓▓▓▓▓▓▓░░  [+extra]│
│ ──────────────────────────── │
│ Leva também? Sorvete 2 bolas │  UX-04 (v1.1)
│ ──────────────────────────── │
│ Subtotal            R$23,00  │
│ No Pix: R$ 21,85 (−R$ 1,15)  │  UX-41
├──────────────────────────────┤
│ [     Continuar · R$23,00   ]│
└──────────────────────────────┘
```

### 4. Checkout (uma tela)

```
┌──────────────────────────────┐
│ (●) Entrega  ( ) Retirada    │
│ Nome      [Ana             ] │  pré-preenchido UX-31
│ WhatsApp  [(11) 9 ____-____] │
│ Não é você? Limpar           │
│ CEP [01310-100] Av. Paulista │  RN-19
│ Bairro: Bela Vista · R$ 7,00 │
│ Nº [  ] Compl. [   ] Ref [  ]│
│ ──────────────────────────── │
│ Pagamento                    │
│ (●) Pix agora  Recomendado   │  RN-32
│     −R$ 1,15                 │  RN-36
│ ( ) …formas da modalidade    │
│ Usamos seus dados só p/ este │
│ pedido. Privacidade ↗        │
├──────────────────────────────┤
│ [ Pagar com Pix · R$ 28,85  ]│
└──────────────────────────────┘
```

### 5. Pix

```
┌──────────────────────────────┐
│ Pague R$ 28,85               │
│ Expira em 19:42              │
│ [   Copiar código Pix      ] │  UX-42
│ 1 Abra o app do seu banco    │
│ 2 Pix › Copia e cola         │
│ 3 Cole e confirme            │
│ ▣▣▣▣ QR (para outro celular) │
│ Não feche esta tela.         │
│ [Já paguei]                  │  UX-43
│ → Aguardando a loja confirmar│
│   [Enviar comprovante ↗ WA]  │
└──────────────────────────────┘
```

### 6. Acompanhamento (`/pedido/:token`)

```
┌──────────────────────────────┐
│ Pedido RA-4821               │
│ Previsão: 19:40–20:00        │  UX-61
│ ✓ Recebido          19:02    │
│ ✓ Aceito            19:04    │
│ ● Em preparo                 │  UX-60
│   "Seu açaí está sendo montado"
│ ○ Saiu para entrega          │
│ ○ Concluído                  │
│ [Falar com a loja ↗]         │  UX-62
│ [Salvar link] [Compartilhar] │  UX-63
│ (concluído) [Pedir de novo]  │  UX-50
└──────────────────────────────┘
```

## Fluxo do cliente

```mermaid
flowchart LR
  A[Link na bio / WhatsApp] --> B[Cardápio]
  B -->|Pedir de novo| D[Carrinho]
  B --> C[Montagem] --> D
  D --> E[Checkout]
  E -->|Pix agora| F[Tela Pix] -->|loja confirma| G[Acompanhamento]
  E -->|paga na loja| G
  G -->|concluído| B
```

## Painel da loja (`/loja`)

### Fila

```
┌──────────────────────────────────────────────┐
│ Rei do Açaí · ● Aberto [Fechar agora]  🔔    │
├───────────────┬───────────────┬──────────────┤
│ Aguard. Pix(1)│ Novos (2)     │ Em andamento │
│ RA-4821       │ ▌RA-4822 NOVO │ RA-4810      │
│ R$ 28,85      │ Retirada      │ Em preparo   │
│ expira 12 min │ R$ 18,00      │ [Saiu p/ ent]│
│ [Pix recebido]│ [Aceitar]     │              │
│               │  Recusar…     │              │
├───────────────┴───────────────┴──────────────┤
│ Hoje: 14 pedidos · R$ 412,00 · ticket R$29,43│  CA-37
│ 57% com extras · 71% Pix agora               │
└──────────────────────────────────────────────┘
```

No celular, as colunas viram abas com contador. Cartão aberto: itens, endereço, [WhatsApp ↗], [Abrir no mapa ↗], histórico.

### Cardápio (painel)

```
┌──────────────────────────────┐
│ Açaí no copo ▾   [+ Produto] │
│ ≡ Copo 400 ml  R$18 ☆ ◉ativo │  ★ = Mais pedidos UX-11
│ ≡ Copo 500 ml  R$22 ★ ◉ativo │
│ Extras            [+ Extra]  │
│ ≡ Morango R$5 ★  ◉ ○esgotado │  ★ = selo UX-02
└──────────────────────────────┘
```

`≡` arrasta para ordenar (RN-17: a ordem é da loja).
