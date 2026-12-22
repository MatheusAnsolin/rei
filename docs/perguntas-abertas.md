# Perguntas abertas

Nenhuma bloqueia a v1: tudo abaixo é configuração (ADR 0006) e o loop usa o padrão indicado.

| # | Pergunta | Responsável | Padrão adotado enquanto não há resposta | Bloqueia? |
|---|---|---|---|---|
| P-01 | Cardápio real: produtos, preços, limites, fotos | Dono da loja (via Matheus) | Seed com o cardápio do legado corrigido (sem duplicatas, preços distintos por tamanho) | Não |
| P-02 | Horários de funcionamento | Dono | Seg–Dom, 14:00–22:00 | Não |
| P-03 | Bairros atendidos e taxa de cada um | Dono | 3 bairros fictícios com taxas de R$ 5, R$ 7 e R$ 10 | Não |
| P-04 | Pedido mínimo para entrega | Dono | R$ 15,00 | Não |
| P-05 | Chave Pix, nome e cidade do recebedor | Dono | Chave fictícia no seed; produção exige configurar antes de abrir | Não (bloqueia só a abertura em produção) |
| P-06 | Há entregador com maquininha? | Dono | "Cartão na entrega" desligado | Não |
| P-07 | Prazo para confirmar Pix antes de expirar | Dono | 20 minutos | Não |
| P-08 | Domínio próprio (custo anual) | Matheus/dono | Demo usa `*.trycloudflare.com`; produção decide na v1.1 | Não (v1.1) |
| P-10 | Contratar VPS (mensalidade; atenção ao preço de renovação) | Matheus/dono | Nada contratado; v1 roda em demo gratuita | Não (v1.1) |
| P-11 | Extras ocupam o limite do produto? | Dono | **Não** (extras fora do limite, para elevar o ticket médio); configurável no painel | Não |
| P-12 | Desconto para quem paga com Pix agora? Quanto? | Dono | 0% (selo "recomendado" sem desconto); configurável | Não |
| P-13 | Máximo de extras por item | Dono | 6 por item, 2 por tipo; configurável | Não |
| P-09 | Quantos atendentes usam o painel? | Dono | Um usuário admin; várias sessões simultâneas permitidas | Não |
