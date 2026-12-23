# Princípios de UX: Rei do Açaí

Status: **aprovado** (Matheus, 2026-12-23). Vale para as telas do cliente e do painel. Base: `benchmark.md` (UX-xx) e as regras em `../regras-de-negocio.md`.

## 1. O norte

> Montar o açaí do jeito que gosta e pagar em menos de 2 minutos, sem baixar nada e sem criar conta.

Em caso de conflito, a ordem de prioridade é: **concluir o pedido** > **ticket médio** > **beleza**. Upsell que atrapalha a conclusão perde.

## 2. Tom de voz

- Fala de balcão: próxima, curta, em segunda pessoa ("Monte seu açaí", "Seu pedido saiu!"). Sem gírias forçadas, sem "Prezado cliente".
- Verbos de ação nos botões: "Adicionar · R$ 18,00", "Pagar com Pix", "Pedir de novo". Nunca "OK", "Enviar" ou "Continuar" soltos.
- Erro diz o que fazer: "Escolha até 3 acompanhamentos" (não "Erro de validação"). As mensagens 422 da API já seguem esse padrão; o front não reescreve, só posiciona.
- Honestidade: status e tempos reais. Nada de escassez artificial, contadores inflados ou extra pago pré-marcado (UX-08, UX-22, UX-74).
- Emoji: no máximo um, em momentos de celebração (pedido concluído). Nunca em botão nem em erro.

## 3. Mobile-first

- Projeto para **360–390 px** de largura (e2e roda em Pixel 7); sem rolagem horizontal em 375 px (CA-41). Desktop é a mesma coluna centralizada, até 480 px.
- **Ação principal no polegar**: barra fixa no rodapé com o próximo passo e o valor ("Ver carrinho · 2 itens · R$ 36,00"). Uma única ação primária por tela.
- Alvos de toque de no mínimo **44 × 44 px**; contadores `−` / `+` com 48 px.
- Teclado certo: `inputmode="numeric"` em CEP, número e telefone; `autocomplete` em nome (`name`), telefone (`tel-national`), CEP (`postal-code`), rua (`address-line1`) (UX-32).
- Rede ruim é o caso normal: skeleton no carregamento do cardápio, botão desabilitado com indicador durante o envio do pedido (evita pedido duplicado), mensagem clara se cair a conexão.
- Nada essencial depende de hover. Modais viram *bottom sheets* em tela cheia.

## 4. Hierarquia do cardápio

Ordem da página inicial, de cima para baixo:

1. **Cabeçalho de marca** (UX-21): logo, estado da loja e tempo estimado em uma linha ("Aberto até 22:00 · Entrega 40–60 min", UX-61/UX-70). Se fechada: faixa "Fechado · abre amanhã às 14:00", cardápio navegável, checkout bloqueado (CA-15, UX-72).
2. **Pedir de novo** (UX-50): cartão com o último pedido, só se houver um no navegador.
3. **Mais pedidos** (UX-11): 1 a 3 produtos escolhidos pela loja, com foto grande.
4. **Categorias** com abas fixas no topo ao rolar (Açaí no copo, Barcas, Roletas; ver `cardapio-atual.md`); cada produto com foto, nome, descrição curta (tamanho, o que vem) e "a partir de R$ X".

Na **montagem** (RN-17): calda → extras → acompanhamentos, cada grupo com título, regra visível ("Escolha até 3 · grátis", "Opcional · pago") e contador de quantos já escolheu. Extras com foto e preço; selo "Mais pedido" em até 3 (UX-02). Preço ao vivo no botão fixo. Grupo obrigatório não cumprido rola até ele e o destaca.

No **carrinho**: itens com resumo das escolhas, editar e remover; barra "faltam R$ X para o mínimo" (UX-05); preço no Pix com a economia (UX-41).

## 5. Checkout

- Uma tela, seções em ordem: **modalidade → seus dados → endereço (se entrega) → pagamento** (UX-30). Total sempre visível no rodapé.
- Pré-preenche nome, WhatsApp e último endereço guardados no navegador (RN-19, UX-31), com "Não é você? Limpar".
- "Pix agora" primeiro, com selo "Recomendado" e o desconto em valor ("−R$ 2,20"), não só em %.
- Aviso de privacidade em uma linha com link: "Usamos seu nome, WhatsApp e endereço só para este pedido."

## 6. Pix e acompanhamento

- Tela Pix (UX-42): valor grande, QR, botão "Copiar código" de largura total, 3 passos numerados, contagem regressiva e "Não feche esta tela". No celular o "copia e cola" vem **antes** do QR (quem está no celular não escaneia a própria tela).
- "Já paguei" (UX-43) muda para "Aguardando a loja confirmar" e oferece enviar o comprovante pelo WhatsApp; não altera o status no servidor.
- Acompanhamento (UX-60 a UX-63): linha do tempo, passo atual com texto humano, tempo estimado, "Falar com a loja", "Salvar link" e, no fim, "Pedir de novo".

## 7. Painel da loja

- Feito para **celular ou tablet no balcão**, com mãos ocupadas: botões grandes, uma ação principal por cartão de pedido ("Aceitar", "Saiu para entrega").
- Pedido novo: som + cartão destacado até ser aberto (RN-23). Pedidos aguardando Pix ficam numa coluna própria com o valor em destaque para bater com o extrato.
- Cores por status consistentes entre fila e cliente; nunca só cor (sempre rótulo).
- Ações destrutivas (recusar, cancelar) pedem motivo e ficam longe do botão principal.

## 8. Acessibilidade (meta: WCAG 2.2 AA)

- Zero violações `serious`/`critical` do axe nas telas do cliente (CA-41).
- Contraste ≥ 4,5:1 para texto; o roxo `acai-*` sobre branco é usado em texto só nos tons escuros. Verificar os tokens em `src/index.css`.
- Contadores com rótulo acessível ("Adicionar Morango, R$ 5,00, 1 selecionado") e `aria-live` no preço total e no status do pedido.
- Fotos de produto com `alt` descritivo; fotos decorativas com `alt=""`.
- Foco visível, ordem de tabulação seguindo a visual; bottom sheets prendem o foco e fecham com Esc/voltar.
- Respeitar `prefers-reduced-motion` e fonte do sistema ampliada (layout não quebra a 200%).
- Não depender de cor para estado (esgotado, selecionado, status).

## 9. Medir

Cada prática aprovada deve mexer em um número do resumo do dia (CA-37): ticket médio, % com extras, % Pix agora. A loja revisa a ordem dos extras e os destaques olhando esses números (UX-83 na v1.1).
