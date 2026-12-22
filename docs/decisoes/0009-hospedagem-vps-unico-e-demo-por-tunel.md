# 0009: Produção num VPS único com Docker Compose; demo gratuita por túnel
Data: 2026-12-22
Status: proposta (a contratação do VPS gera cobrança e exige aprovação explícita do Matheus/dono antes)
Decidido por: Matheus (direção); Claude (desenho)

## Contexto
Os free tiers de API não são recomendados para produção pelos próprios provedores, e os termos de uso comercial não estavam claros (pesquisa de 2026-12-21). O Matheus prefere um VPS barato. Antes disso, ele precisa de um ambiente **gratuito** para o pai testar de ponta a ponta pelo celular.

## Opções consideradas
| Opção | Efeito | Complexidade | Custo | Reversibilidade |
|---|---|---|---|---|
| Free tiers (Pages + Render + Neon) | Funciona, mas a API dorme e os provedores desaconselham produção | Média (3 provedores) | R$ 0 | Alta |
| **VPS único (web + API + Postgres em Docker Compose, Caddy com HTTPS automático)** | Sempre ligado, sem termos de free tier | Baixa (1 máquina, 1 arquivo) | Mensalidade do VPS | Alta (compose roda em qualquer VPS) |
| Um VPS por componente | Isolamento | Alta | 3× o custo | — |
| Hospedagem compartilhada (não VPS) | — | Não roda container nem Postgres de forma confiável | — | — |
| **Demo: Compose no PC do Matheus + Cloudflare Quick Tunnel** | URL pública temporária `*.trycloudflare.com`, sem conta | Baixa | R$ 0 | — |

## Decisão
1. **Demo (v1, R$ 0)**: `npm run demo` no `rei` sobe a mesma stack de produção no PC do Matheus e a publica via Cloudflare Quick Tunnel. Limitações aceitas: URL muda a cada execução, sem garantia de disponibilidade, só funciona com o PC ligado; usar o modo protegido por e-mail se a versão do `cloudflared` suportar.
2. **Produção (v1.1)**: **um único VPS** de entrada (referência: Hostinger KVM 1, com 1 vCPU, 4 GB RAM, 50 GB NVMe e datacenter no Brasil, segundo a página consultada em 2026-12-22). Containers: `caddy` (HTTPS, serve o web estático, faz proxy de `/api`), `api`, `postgres` com volume, `backup` (dump diário criptografado para fora do VPS). Imagens construídas no GitHub Actions e publicadas no GHCR (gratuito para repositórios públicos); deploy por SSH com `docker compose pull && up -d`.
3. O arquivo de produção (`compose.prod.yml` + `Caddyfile`) vive em `rei/infra/` (o `rei` é a casa da documentação de produto, ADR 0001).

## Consequências
- Positivas: paridade total entre demo e produção (mesmo compose); um único provedor; nenhum termo de free tier.
- Negativas / dívida assumida: o VPS é nosso para manter (atualizações de segurança, firewall, backup). Isso é mitigado com atualizações automáticas, `ufw` liberando só 22/80/443, SSH por chave e backup diário testado.
- Custo: a Hostinger cobra o preço promocional em contrato longo e renova **mais caro** (fontes de 2026-12 citam cerca do dobro). Confirmar o preço vigente e a emissão de nota fiscal antes de contratar.
- Gatilho de revisão: mais de uma loja, ou CPU constantemente acima de 70%.

## Referências
- https://www.hostinger.com/br/hospedagem-vps (consultado em 2026-12-22)
- https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/ (consultado em 2026-12-22)
