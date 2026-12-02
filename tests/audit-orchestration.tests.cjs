const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const tasks = ['audit:ts', 'audit:eslint', 'audit:deps', 'audit:npm', 'audit:test'];

for (const failure of [null, ...tasks]) {
  test(`audit orchestration ${failure ? `stops at ${failure}` : 'runs every gate in order'}`, () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'audit-orchestration-'));
    try {
      const log = path.join(directory, 'calls');
      writeFileSync(log, '');
      writeFileSync(path.join(directory, 'npm'), `#!/bin/sh
[ "$#" -eq 2 ] && [ "$1" = run ] || exit 91
printf '%s\\n' "$2" >> "$AUDIT_TASK_LOG"
[ "$2" != "$AUDIT_FAIL_TASK" ] || exit 37
`, { mode: 0o700 });
      const result = spawnSync('/bin/sh', ['-c', manifest.scripts['audit:all']], {
        cwd: root,
        env: { PATH: directory, AUDIT_TASK_LOG: log, AUDIT_FAIL_TASK: failure ?? '' },
        encoding: 'utf8', timeout: 5000,
      });
      assert.equal(result.error, undefined);
      assert.equal(result.status, failure ? 37 : 0, result.stderr);
      const calls = readFileSync(log, 'utf8').trim().split('\n');
      assert.deepEqual(calls, failure ? tasks.slice(0, tasks.indexOf(failure) + 1) : tasks);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
}
