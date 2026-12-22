# 0010: Endereço de entrega por CEP (ViaCEP) com taxa por bairro
Data: 2026-12-22
Status: aceita
Decidido por: Claude, por delegação (ponto de baixo impacto, configurável)

## Contexto
A entrega precisa de endereço completo para o motoboy e de uma regra de taxa que o dono entenda e altere sozinho, sem custo de API de mapas e com mínimo atrito no celular.

## Opções consideradas
| Opção | Efeito para o cliente | Complexidade | Custo | Reversibilidade |
|---|---|---|---|---|
| Texto livre | Digita tudo; erros de bairro | Baixa | R$ 0 | Alta |
| **CEP → autopreenche rua/bairro/cidade (ViaCEP, gratuito e sem chave); cliente completa número, complemento e referência; taxa pelo bairro da lista da loja** | Digita CEP + número | Baixa | R$ 0 | Alta |
| Mapa/geolocalização com taxa por distância | Toca no mapa | Alta | APIs de mapa pagas acima da cota | Média |

## Decisão
- Campos: CEP, rua, número, complemento (opcional), bairro, ponto de referência (opcional). A cidade é fixa, a da loja.
- A API consulta o ViaCEP (com cache e timeout de 3 s). O bairro retornado é casado com a lista de bairros atendidos (comparação sem acento e sem caixa, com sinônimos configuráveis). Sem correspondência, ou com o ViaCEP fora do ar, o cliente **escolhe o bairro numa lista** e digita a rua. O pedido nunca trava por falha externa.
- Bairro fora da lista → "Não entregamos neste bairro" + sugestão de retirada.
- O último endereço usado fica salvo no navegador para o próximo pedido (sem conta).
- No painel, o pedido mostra um botão "Abrir no mapa" (link do Google Maps com o endereço em texto, sem API) e o WhatsApp do cliente, para o motoboy.

## Consequências
- Positivas: atrito mínimo; taxa previsível e editável pelo dono; custo zero.
- Negativas: a taxa por bairro é aproximada (bairros grandes); o casamento de nomes depende dos sinônimos cadastrados.
- Gatilho de revisão: reclamação de taxa injusta em bairros grandes → faixas por distância.

## Referências
- https://viacep.com.br (serviço público gratuito de consulta de CEP)
