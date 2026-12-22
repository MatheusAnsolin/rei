// Gera src/api/schema.d.ts a partir do openapi.json do api1 (contrato versionado lá).
//   npm run api:types            -> regrava os tipos
//   npm run api:types -- --check -> falha se os tipos commitados estiverem desatualizados (CI)
// O openapi-typescript exige TypeScript 5, então roda isolado via npx (o projeto usa TS 7).
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const apiDir = resolve(process.env.API_DIR ?? '../api1');
const entrada = resolve(apiDir, 'openapi.json');
const destino = resolve('src/api/schema.d.ts');
const check = process.argv.includes('--check');

if (!existsSync(entrada)) {
  console.error(
    `api:types: não encontrei ${entrada}. Clone o api1 ao lado deste repo ou defina API_DIR.`,
  );
  process.exit(1);
}

const saida = check ? join(mkdtempSync(join(tmpdir(), 'api-types-')), 'schema.d.ts') : destino;
const r = spawnSync(
  'npx',
  [
    '-y',
    '-p',
    'typescript@5',
    '-p',
    'openapi-typescript@7.13.0',
    'openapi-typescript',
    entrada,
    '-o',
    saida,
  ],
  { stdio: 'inherit', shell: process.platform === 'win32' },
);
if (r.status !== 0) process.exit(r.status ?? 1);

if (check) {
  const norm = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  if (!existsSync(destino) || norm(destino) !== norm(saida)) {
    console.error(
      'src/api/schema.d.ts desatualizado: rode `npm run api:types` e commite o resultado.',
    );
    process.exit(1);
  }
  console.log('tipos da API em dia');
}
