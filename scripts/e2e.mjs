// Sobe a API real (Postgres + API em container) a partir do repositório irmão e roda o Playwright.
//   npm run e2e               -> sobe/reaproveita a stack e testa
//   npm run e2e -- --headed   -> argumentos extras vão para o Playwright
//   npm run e2e:down          -> derruba a stack da API
// API_DIR aponta para o checkout do api1 (padrão: ../api1; no CI, o workflow faz o checkout lá).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const apiDir = resolve(process.env.API_DIR ?? '../api1');
const compose = ['compose', '-f', resolve(apiDir, 'compose.yaml'), '--profile', 'full'];

if (!existsSync(resolve(apiDir, 'compose.yaml'))) {
  console.error(
    `e2e: não encontrei ${apiDir}/compose.yaml. Clone MatheusAnsolin/api1 ao lado deste repo ou defina API_DIR.`,
  );
  process.exit(1);
}

const run = (cmd, args, opts = {}) => {
  const r = spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    ...opts,
  });
  return r.status ?? 1;
};

if (process.argv[2] === 'down') {
  process.exit(run('docker', [...compose, 'down', '-v']));
}

console.log(`e2e: subindo a API a partir de ${apiDir}`);
if (run('docker', [...compose, 'up', '-d', '--build', '--wait'], { cwd: apiDir }) !== 0) {
  run('docker', [...compose, 'logs', '--tail', '80'], { cwd: apiDir });
  process.exit(1);
}

process.exit(run('npx', ['playwright', 'test', ...process.argv.slice(2)]));
