# Plano de deploy

> ADR 0009. Demo gratuita na v1; produção num VPS único na v1.1.
> Pesquisas: free tiers em 2026-12-21 (descartados para produção); Hostinger e Cloudflare Quick Tunnel em 2026-12-22. Reconfira preços antes de contratar.

## Visão geral

```mermaid
flowchart LR
  subgraph VPS["VPS único (Docker Compose)"]
    C[caddy<br/>HTTPS automático<br/>serve web estático<br/>proxy /api] --> A[api<br/>NestJS]
    A --> P[(postgres 17<br/>volume)]
    B[backup<br/>pg_dump diário<br/>criptografado] --> P
  end
  U[Cliente / painel] -->|HTTPS 443| C
  GH[GitHub Actions] -->|build| R[GHCR<br/>imagens]
  GH -->|SSH: compose pull + up| VPS
  M[UptimeRobot] -->|/api/health| C
  B -->|dump .age| X[Armazenamento externo]
```

Um VPS só basta: a loja tem volume baixo (dezenas a poucas centenas de pedidos por dia), e web + API + Postgres cabem com folga em 1 vCPU e 4 GB de RAM. Um VPS por componente triplicaria o custo sem ganho real nessa escala.

## Ambientes

| Ambiente | Onde | Para quê | Custo |
|---|---|---|---|
| Local | PC do Matheus, `docker compose` | Desenvolvimento e e2e | R$ 0 |
| **Demo** (v1) | PC do Matheus + Cloudflare Quick Tunnel (`*.trycloudflare.com`) | O dono testar de ponta a ponta pelo celular | R$ 0 |
| Produção (v1.1) | VPS de entrada (referência: Hostinger KVM 1, datacenter no Brasil) | Loja operando | Mensalidade do VPS + domínio |

### Demo (v1): como funciona
1. `npm run demo` no `rei`: sobe `infra/compose.prod.yml` localmente (mesmas imagens da produção), roda migrations e seed de demonstração, e inicia `cloudflared tunnel --url http://localhost:80`.
2. O terminal mostra a URL pública e um QR Code dela; o dono abre no celular. O painel fica em `<url>/loja`, com a senha da demo gerada na hora e mostrada só no terminal.
3. Limitações aceitas: a URL muda a cada execução; só funciona com o PC ligado; sem garantia de disponibilidade. Se o `cloudflared` instalado suportar o modo protegido por e-mail, a demo restringe o acesso ao e-mail do dono.
4. Pré-requisito único: instalar o `cloudflared` (gratuito, sem conta): `winget install Cloudflare.cloudflared`.

## Produção (v1.1)

### Pré-requisitos (decisões que geram custo: exigem sua aprovação)
- [ ] Contratar o VPS. Confirmar na página oficial o preço vigente, o **preço de renovação** (fontes de dez/2026 indicam que a renovação custa cerca do dobro da promoção) e a emissão de nota fiscal.
- [ ] Domínio (ex.: `.com.br`, pago anualmente), necessário para HTTPS com nome amigável. Alternativa gratuita para teste: `sslip.io` com o IP do VPS.

### Passo a passo
1. **Servidor**: Ubuntu LTS; usuário sem root com SSH por chave; senha desabilitada; `ufw` liberando só 22, 80 e 443; `unattended-upgrades`; Docker Engine + Compose.
2. **DNS**: registro A do domínio → IP do VPS.
3. **Imagens**: o CI de cada repo publica no GHCR (`ghcr.io/matheusansolin/rei-web`, `.../api1-api`) com tag do commit e `latest`.
4. **Configuração**: `/opt/rei/.env` no servidor (nunca no Git): `DATABASE_URL`, `POSTGRES_PASSWORD`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_INICIAL`, `DOMINIO`, `SENTRY_DSN`, `BACKUP_AGE_RECIPIENT`.
5. **Deploy**: workflow manual/por tag no `rei` faz SSH e roda `docker compose -f compose.prod.yml pull && docker compose up -d`. A API roda `prisma migrate deploy` ao iniciar.
6. **Configuração da loja**: chave Pix real, horários, bairros e cardápio real pelo painel.
7. **Observabilidade**: UptimeRobot (web e `/api/health`, alerta por e-mail); Sentry na API e no web (ler os termos do plano gratuito antes); logs via `docker compose logs`, com rotação configurada.
8. **Smoke**: `npm run smoke -- https://<dominio>` após cada deploy.

## Backup e restauração
- Container `backup`: `pg_dump` diário → criptografado com `age` (chave pública no servidor, privada só com o Matheus) → enviado para fora do VPS. Destino gratuito a decidir na v1.1 (candidatos: artefato do GitHub Actions ou bucket com free tier).
- O backup semanal do próprio provedor do VPS é uma camada extra, não a principal.
- **Teste de restauração** mensal em ambiente local, documentado no runbook.

## Rollback
- Web/API: `docker compose up -d` com a tag do commit anterior.
- Banco: migrations sempre aditivas (expandir → migrar → contrair); restauração do dump só em último caso.

## Riscos
| Risco | Mitigação |
|---|---|
| VPS sem redundância (caiu, a loja para de receber pedidos online) | Monitor com alerta por e-mail; a loja ainda atende por telefone/WhatsApp; restauração documentada |
| Segurança do servidor é responsabilidade nossa | Hardening acima; só portas 80/443 públicas; Postgres sem porta exposta |
| Renovação mais cara que a promoção | Registrar o custo real no financeiro do projeto; compose portátil para trocar de provedor |
| Demo exposta na internet | URL aleatória e temporária; dados fictícios; senha forte gerada; encerrar o túnel após a apresentação |
