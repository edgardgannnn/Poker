
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);

const viteCli = fileURLToPath(
  new URL('../node_modules/vite/bin/vite.js', import.meta.url)
);

const electronBuilderCli = fileURLToPath(
  new URL('../node_modules/electron-builder/cli.js', import.meta.url)
);

function run(script, scriptArgs, extraEnv = {}) {
  console.log(`\nЗапуск: ${scriptArgs.join(' ')}`);

  const result = spawnSync(
    process.execPath,
    [script, ...scriptArgs],
    {
      stdio: 'inherit',
      env: { ...process.env, ...extraEnv },
    }
  );

  if (result.error) {
    console.error('Ошибка запуска:', result.error);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error(`Команда завершилась с кодом: ${result.status}`);
    process.exit(result.status ?? 1);
  }
}

run(viteCli, ['build'], { ELECTRON_BUILD: 'true' });

// Запрещаем автоматическую публикацию в GitHub Releases.
run(electronBuilderCli, [...args, '--publish', 'never']);
