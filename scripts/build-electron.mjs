import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const targetFlags = args.length > 0 ? args : [];

const viteBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';

function run(command, commandArgs, extraEnv = {}) {
  const result = spawnSync(command, commandArgs, {
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run(viteBin, ['vite', 'build'], { ELECTRON_BUILD: 'true' });
run(viteBin, ['electron-builder', ...targetFlags]);
