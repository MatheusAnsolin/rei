# Progresso: v1.0
Atualizado: 2026-12-23 01:20

## Estado atual
Em andamento: CA-34 (configurações da loja).
Último "deploy": nenhum ambiente publicado ainda (a demo por túnel é o CA-44).
CI: `api1` verde (run 51118989294); `rei` verde (run 51119225014: verify + e2e integrado).

## Ordem planejada (dependências)
1. API: CA-03 schema/seed → CA-05 OpenAPI + tipos → CA-10, CA-11 → CA-13, CA-21 → CA-12 → CA-14 → CA-30 → CA-31, CA-32 → CA-33, CA-34 → CA-37
2. Web: CA-15 → CA-16 → CA-17 → CA-18 → CA-19 → CA-20 → CA-35 → CA-36 → CA-37 (tela)
3. Integração e entrega: CA-40 → CA-41 → CA-42 → CA-44 → CA-43

## Critérios
### Fundação
- [x] CA-01 `[api]`: commit `1becbf4` (api1); `npm run verify` verde local e no CI (run 51099166862: verify + docker)
- [x] CA-02 `[web]`: verify + e2e integrado verdes local e no CI (run 51101372945)
- [x] CA-03 `[api]`: migration `20261222155353_inicial`, seed idempotente (`prisma/seed.ts`), e2e `test/seed.e2e-spec.ts`; seed validado também no container
- [x] CA-04 `[api]`: `/health` sem banco, `/health/ready` com banco, logs JSON (pino) com `x-request-id` e sem dados pessoais; e2e `test/health.e2e-spec.ts`
- [x] CA-05: `api1/openapi.json` (checado no `verify` do api1) → `rei/src/api/schema.d.ts` via `npm run api:types` (checado no CI do rei); cliente `openapi-fetch` em `src/lib/api.ts`

### Cliente
- [x] CA-10 `[api]`: `GET /cardapio` (só ativos, ordenados, centavos, regras de montagem); e2e `test/cardapio.e2e-spec.ts`; commit `b4211b6`
- [x] CA-11 `[api]`: `GET /loja/status` (RN-15, fuso `America/Sao_Paulo`, "fechar agora"); unit `src/loja/funcionamento.spec.ts` + e2e `test/loja-status.e2e-spec.ts`; commit `b4211b6`
- [x] CA-13 `[api]`: `gerarPayloadPix` (EMV-MPM, CRC16 conferido com o exemplo do manual do BCB); unit `src/pix/brcode.spec.ts`; commit `5d0c010`
- [x] CA-21 `[api]`: `GET /cep/:cep` (ViaCEP, timeout 3 s, cache 24 h, nunca 5xx, sinônimos de bairro, cidade/UF configuráveis) e `GET /bairros`; e2e `test/cep.e2e-spec.ts` (ViaCEP simulado); commit `5d0c010`
- [x] CA-12 `[api]`: `POST /pedidos` (src/pedidos); unit `calculo.spec.ts` (regras e exemplos das RNs) + e2e `test/pedidos.e2e-spec.ts` com tabela de casos válidos/inválidos; 422 = `{ message, erros: [{campo, mensagem}] }`
- [x] CA-14 `[api]`: `GET /acompanhar/:token` (token de 192 bits, sem telefone/endereço, 404 se inexistente); e2e no mesmo arquivo
- [ ] CA-15 · [ ] CA-16 · [ ] CA-17 · [ ] CA-18 · [ ] CA-19 · [ ] CA-20

### Loja
- [x] CA-30 `[api]`: `src/auth` (login/logout/me, guard global por prefixo `/admin`, throttler 5/min/IP); e2e `test/auth.e2e-spec.ts`
- [x] CA-31 `[api]`: `src/pedidos/admin-pedidos.*` + matriz pura `transicoes.ts`; unit `transicoes.spec.ts` (todos os pares × modalidade) + e2e `test/admin-pedidos.e2e-spec.ts`
- [x] CA-32 `[api]`: `expirarVencidos()` (idempotente, atômico) + `ExpiracaoJob` (@Cron a cada minuto); verificado no e2e com relógio controlado (19:19:59 não expira, 19:21 expira) e boot do agendador no container
- [x] CA-33 `[api]`: `src/cardapio/admin/*` (ADR 0012 aceita) + regras puras `regras-cardapio.ts`; e2e `test/admin-cardapio.e2e-spec.ts` (CRUD, 401, 409 nome/vendido, ordem refletida no `/cardapio`, preço alterado sem mudar pedido anterior); api1 `809bdbd`
- [ ] CA-34 · [ ] CA-35 · [ ] CA-36 · [ ] CA-37

### Integração e entrega
- [ ] CA-40 · [ ] CA-41 · [ ] CA-42 · [ ] CA-43 · [ ] CA-44

## Decisões tomadas no loop (dentro das suposições aprovadas)
- Harness como scripts `npm` (mesmos nomes do contrato), sem instalar o `just`.
- NestJS **12** (não 11): era a versão atual. O padrão do framework trouxe **Vitest + oxlint** no lugar de Jest + ESLint; adotado nos dois repos.
- **Prisma 7.10.1 fixado**: a tag `latest` do npm aponta para a 8.0.0-rc, que além disso exige Node ≥ 22.18.
- TypeScript 7 no web (padrão do template Vite); `openapi-typescript` roda isolado com TS 5 via `npx`.
- O `api1` mantém a branch `master` (não renomeada, para não mexer nas configurações do GitHub).
- Removidos do scaffold: `@nestjs/mau`/script de deploy do Mau (nuvem paga do Nest), menções ao NestJS Observe (telemetria paga) e as skills de agente instaladas pelo `prisma init` e pela CLI do Nest.
- Postgres local na porta **5433**, com bancos `rei` (dev) e `rei_test` (e2e).
- Banco de teste: o Prisma bloqueia `migrate reset` quando chamado por agente de IA. Não contornado; o e2e usa `migrate deploy` + `TRUNCATE` + seed, com trava que só aceita bancos `*_test`.
- Seed: produção exige `ADMIN_EMAIL`/`ADMIN_PASSWORD`; local usa `admin@rei.local` / `acai-dev-123`. Preços da Barca 700 g (R$ 28) e do Sorvete 1 L (R$ 25) são fictícios (o legado tinha preços repetidos).
- `Relogio` injetável (`src/common/relogio.ts`): os e2e usam relógio fixo (terça 22/12/2026 19:00 SP) para regras de horário.
- CI do api1 falhou no CA-05 (`openapi:check` sem `.env`); corrigido com `src/openapi-env.ts` importado primeiro (commit de fix).
- ValidationPipe descarta campos desconhecidos (antes rejeitava com 400): o exemplo da RN-10 pede que um `total` do navegador seja ignorado.
- 422 traz todos os erros do formulário de uma vez (`erros[]` com o caminho do campo) para o checkout marcar cada campo (CA-18); loja fechada responde só esse erro.
- Telefone: aceita celular (11 dígitos, começa com 9) e fixo (10 dígitos), com ou sem +55/0.
- Sessão: `@nestjs/jwt` (pacote oficial; ADR 0004 já previa JWT em cookie). O cookie é lido sem `cookie-parser`. Sessão de 12 h.
- **Pendências para o deploy (CA-42/CA-44):** gerar `JWT_SECRET` e `ADMIN_PASSWORD` próprios (o compose só tem padrões locais); configurar `trust proxy` atrás do Caddy/túnel para o limite de login contar o IP real.
- "Confirmar pagamento" = transição `AGUARDANDO_PAGAMENTO → RECEBIDO`; vale mesmo após o prazo se a rotina ainda não expirou o pedido (a loja viu o dinheiro). Depois de `EXPIRADO`, é final.
- Mudança de status é atômica (`updateMany` com o status esperado): duas abas do painel ou a rotina de expiração não sobrescrevem uma à outra (409).
- O export do OpenAPI falha se houver DTO com nome repetido (colisão `AcompanhamentoDto` cardápio × pedido encontrada e corrigida).
- CA-33: destaque (RN-39) **não** implementado: depende de aplicar as propostas de UX à v1.0 (precisa de coluna nova). O tipo de um adicional não muda depois de criado (campo ignorado no PATCH). Ordem é sempre a lista completa do grupo (categoria ou tipo), senão 422. Saída traz `vendido` para o painel decidir entre "excluir" e "desativar". Seletor de imagens lê `public/img/galeria.json` no web (ADR 0012), sem rota na API.
- Paleta visual própria (açaí roxo + acento verde): os CSS de tokens do legado estavam vazios.

## Diário curto
- 2026-12-21: análise do legado, regras, ADRs 0001–0007, especificação v1.0.
- 2026-12-22: ADRs 0008–0010 (Pix nas duas modalidades, VPS + demo por túnel, endereço por CEP); v1.0 aprovada. Tag `legado-2025` nos dois repos e remoção do código antigo. Fundação: API (NestJS 12, Prisma 7, compose, Dockerfile, CI verde) e web (React 19, Vite 8, Tailwind 4, Vitest, Playwright com e2e integrado contra a API em container, axe sem violações graves).
- 2026-12-22 (tarde): CA-05 a CA-21 da API (cardápio, status da loja, Pix BR Code, CEP).
- 2026-12-23: ADR 0012 aceita (galeria fixa, pronta para upload). CA-33 entregue na API.
