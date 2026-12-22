# Glossário

| Termo | Significado |
|---|---|
| Produto | Base vendável: um copo, barca ou sorvete de tamanho definido, com preço base e limite de adicionais. |
| Categoria | Agrupamento do cardápio (Copos, Barcas, Sorvetes). |
| Calda | Cobertura líquida; no máximo uma por item, gratuita, não conta no limite. |
| Acompanhamento | Adicional gratuito (granola, paçoca...). Conta no limite. |
| Extra | Adicional pago por unidade (morango, KitKat...), exibido antes dos acompanhamentos para elevar o ticket médio. Por padrão não ocupa o limite; tem máximos próprios. |
| Adicional | Extra ou acompanhamento. |
| Limite de adicionais | Máximo de acompanhamentos por item. Extras só contam se a loja configurar assim (padrão: não contam). |
| Item | Um produto montado (calda + adicionais) com quantidade. |
| Pedido | Conjunto de itens de um cliente, com modalidade, pagamento e status. |
| Código do pedido | Identificador curto e legível para a loja e o cliente (ex.: `RA-4821`). Não serve para acessar o pedido. |
| Token de acompanhamento | Identificador longo e aleatório no link que o cliente usa para ver o status. |
| Modalidade | `entrega` ou `retirada`. |
| Pix agora | Pagamento antecipado no checkout, por QR Code Pix gerado pela API, em entrega ou retirada. Forma incentivada. |
| Pagamento no recebimento | Pago ao receber/retirar: Pix, cartão ou dinheiro. |
| BR Code | Padrão do Banco Central para o payload do QR Pix ("Pix copia e cola"). |
| Painel / loja | Área `/loja` do web app, com login, usada pelo dono e atendentes. |
| Esgotado | Item do cardápio pausado: some para o cliente sem ser excluído. |
| Fechar agora | Fechamento manual que se sobrepõe ao horário configurado. |
| Centavos | Todo valor monetário é inteiro em centavos (R$ 13,00 = 1300). |
