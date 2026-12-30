import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const port = 55001;
const server = spawn(process.execPath, [
  'node_modules/@hexlet/chat-server/bin/index.js', '-s', './dist', '-p', String(port),
], { stdio: ['ignore', 'pipe', 'pipe'] });

try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server startup timed out')), 15000);
    server.stdout.on('data', (data) => {
      if (data.toString().includes('Server listening')) {
        clearTimeout(timer);
        resolve();
      }
    });
    server.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Server exited: ${code}`));
    });
    server.on('error', reject);
  });
  const base = `http://127.0.0.1:${port}`;
  assert.equal((await fetch(base)).status, 200);
  const signup = await fetch(`${base}/api/v1/signup`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'local_test', password: 'test123456' }),
  });
  assert.equal(signup.status, 201);
  const { token } = await signup.json();
  const response = await fetch(`${base}/api/v1/channels`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(response.status, 200);
  assert.ok(Array.isArray(await response.json()));
  console.log('Server smoke test passed');
} finally {
  server.kill();
}
