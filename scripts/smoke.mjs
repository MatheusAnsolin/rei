// Smoke test de um ambiente publicado do web (+ API atrás de /api): npm run smoke -- https://url
// Sai com código 1 se qualquer checagem falhar. O fluxo crítico (cardápio, pedido) entra com os CAs.
const base = (process.argv[2] ?? process.env.SMOKE_URL ?? 'http://localhost:4173').replace(
  /\/$/,
  '',
);

const checks = [
  ['web', '/', async (res) => res.ok && (await res.text()).includes('<div id="root">')],
  ['api via /api', '/api/health', async (res) => res.ok && (await res.json()).status === 'ok'],
];

let failed = false;
for (const [name, path, ok] of checks) {
  try {
    const res = await fetch(base + path, { signal: AbortSignal.timeout(15_000) });
    const pass = await ok(res);
    console.log(`${pass ? 'OK  ' : 'FAIL'} ${name} ${res.status} ${base + path}`);
    failed ||= !pass;
  } catch (err) {
    console.log(`FAIL ${name} ${base + path}: ${err.message}`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
