# 0006: Toda regra operacional é configuração da loja, não código
Data: 2026-12-21
Status: aceita
Decidido por: Matheus

## Contexto
Preços, cardápio, horários, formas de pagamento, taxa e área de entrega mudam com a operação. O dono não deve depender de deploy para mudar nada disso.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Constantes/variáveis de ambiente | Simples | Toda mudança exige deploy |
| **Tabelas no Postgres + telas no painel da loja** | Dono muda sozinho, com efeito imediato | Mais telas e validações |

## Decisão
Ficam no banco e são editáveis no painel (`/loja`): cardápio (categorias, produtos, caldas, extras, acompanhamentos, preços, limites, imagens, ativo/esgotado), horários por dia da semana e fechamentos excepcionais, formas de pagamento por modalidade, dados Pix, taxa de entrega por bairro, pedido mínimo, prazo de expiração do Pix, aberto/fechado manual ("fechar agora"). O seed de desenvolvimento usa o cardápio do legado.

## Consequências
- Positivas: operação autônoma; nada operacional no código.
- Negativas / dívida assumida: mais escopo na v1 (telas de configuração); mudanças valem só para pedidos novos (preços congelados no pedido).
- Gatilho de revisão: necessidade de várias lojas na mesma instalação (multi-loja), ver ADR futura.

## Referências
- `docs/produto/regras-de-negocio.md`
