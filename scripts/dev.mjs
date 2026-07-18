import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const nodeMajorVersion = Number.parseInt(process.versions.node.split('.')[0], 10);
const nextCli = fileURLToPath(
  new URL('../node_modules/next/dist/bin/next', import.meta.url),
);

// Node 22+ exposes experimental Web Storage on the server. In some environments
// it is initialized without a persistence file, leaving a broken localStorage
// object that causes Next.js 15 development rendering to fail.
const nodeArguments = nodeMajorVersion >= 22
  ? ['--no-experimental-webstorage']
  : [];

const child = spawn(
  process.execPath,
  [...nodeArguments, nextCli, 'dev', '--turbopack', ...process.argv.slice(2)],
  { stdio: 'inherit' },
);

child.on('error', (error) => {
  console.error('Failed to start the Next.js development server:', error);
  process.exitCode = 1;
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exitCode = code ?? 1;
});
