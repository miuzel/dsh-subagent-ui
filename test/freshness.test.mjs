// Behavior guard for scripts/verify-fresh.mjs, the bundle-freshness gate in
// `pnpm run check`.
//
// The gate used to watch only src/ and scripts/. `scripts/build.mjs` now inlines
// package.json.version into the bundle, so a release bump plus the rebuild that
// follows it changes lib/client.js while those two trees stay untouched — and
// the gate reported `lib/client.js is stale` (exit 1) on a perfectly healthy
// tree. This harness replays that exact sequence in a throwaway git repository:
//
//   (a) bump + rebuild (what `pnpm run check` does, uncommitted) => exit 0;
//       the CONTROL is the same script with the pre-fix dirty set => exit 1,
//       so the green in (a) is the fix and not an always-green gate.
//   (b) after committing bump + rebuilt bundle => still exit 0.
//   (c) version bump committed, rebuilt bundle NOT committed => exit 1: the
//       gate keeps its teeth and still catches a stale committed bundle.
//
// The fixture is a real git repo because the gate asks git for its dirty set;
// it lives under the ignored tmp/ directory and is removed in finally.
// Uses built-ins only, like the other harnesses. `git` missing => one SKIP.
import assert from 'node:assert'
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

process.stdout.on('error', () => {})
process.stderr.on('error', () => {})

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const REAL_GATE = fileURLToPath(new URL('../scripts/verify-fresh.mjs', import.meta.url))
const PATCHED = "dirty(['src', 'scripts', 'package.json'])"
const PREFIX = "dirty(['src', 'scripts'])"

const put = (cwd, file, text) => {
  mkdirSync(join(cwd, dirname(file)), { recursive: true })
  writeFileSync(join(cwd, file), text)
}
// `-c commit.gpgsign=false` keeps the fixture from failing on a machine that
// signs commits globally; it never touches the user's own configuration.
const git = (cwd, ...args) => spawnSync('git', ['-c', 'commit.gpgsign=false', ...args], { cwd, encoding: 'utf8' })
const gate = (cwd, file) => spawnSync(process.execPath, [file], { cwd, encoding: 'utf8' })
const manifest = version => JSON.stringify({ name: 'freshness-gate-fixture', version }, null, 2) + '\n'
// The fixture bundle stands in for `pnpm run build`'s output: it changes exactly
// when the version does, which is the only property this gate depends on.
const bundle = version => 'const PLUGIN_VERSION = ' + JSON.stringify(version) + '\n'

const gitVersion = spawnSync('git', ['--version'], { encoding: 'utf8' })
if (gitVersion.error) {
  console.log('SKIP freshness.test.mjs: git is not available to build the gate fixture')
  process.exit(0)
}

mkdirSync(join(ROOT, 'tmp'), { recursive: true })
const dir = mkdtempSync(join(ROOT, 'tmp', 'freshness-gate-'))
const controlPath = dir + '-control-gate.mjs'
let stage = 'setup'
try {
  put(dir, 'package.json', manifest('1.0.0'))
  put(dir, 'src/client/mod.js', "export const marker = 'source'\n")
  put(dir, 'lib/client.js', bundle('1.0.0'))
  mkdirSync(join(dir, 'scripts'), { recursive: true })
  copyFileSync(REAL_GATE, join(dir, 'scripts', 'verify-fresh.mjs'))

  const init = git(dir, 'init', '-q')
  assert.strictEqual(init.status, 0, 'fixture: git init succeeds; stderr=' + (init.stderr || '').trim())
  git(dir, 'config', 'user.email', 'freshness@test.invalid')
  git(dir, 'config', 'user.name', 'freshness gate')
  git(dir, 'add', '-A')
  const base = git(dir, 'commit', '-q', '-m', 'base')
  assert.strictEqual(base.status, 0, 'fixture: the baseline commit succeeds; stderr=' + (base.stderr || '').trim())

  // The shipped gate must actually be the patched one, and the control must be
  // its pre-fix text. Asserting the swap keeps the control honest.
  const realSource = readFileSync(REAL_GATE, 'utf8')
  assert.ok(realSource.includes(PATCHED), 'the shipped gate lists package.json in its dirty set')
  const controlSource = realSource.replace(PATCHED, PREFIX)
  assert.notStrictEqual(controlSource, realSource, 'the control gate is built from the pre-fix dirty set')
  writeFileSync(controlPath, controlSource)

  // (a) The reported false red: bump package.json and rebuild, both uncommitted.
  stage = 'a: bump + rebuild'
  put(dir, 'package.json', manifest('1.0.1'))
  put(dir, 'lib/client.js', bundle('1.0.1'))
  const fixed = gate(dir, 'scripts/verify-fresh.mjs')
  assert.strictEqual(fixed.status, 0, 'bump + rebuild passes the gate (no false stale); stderr=' + (fixed.stderr || '').trim())
  assert.ok(fixed.stdout.includes('OK'), 'the gate reports OK; stdout=' + (fixed.stdout || '').trim())

  const control = gate(dir, controlPath)
  assert.strictEqual(control.status, 1, 'CONTROL: the pre-fix dirty set reports the same healthy tree stale')
  assert.ok(control.stderr.includes('lib/client.js is stale'), 'CONTROL: the red is the reported stale message; stderr=' + (control.stderr || '').trim())

  // (b) Committing both (the daily loop) stays green.
  stage = 'b: commit bump + rebuilt bundle'
  git(dir, 'add', '-A')
  const bumpCommit = git(dir, 'commit', '-q', '-m', 'bump 1.0.1')
  assert.strictEqual(bumpCommit.status, 0, 'fixture: the bump commit succeeds; stderr=' + (bumpCommit.stderr || '').trim())
  const committed = gate(dir, 'scripts/verify-fresh.mjs')
  assert.strictEqual(committed.status, 0, 'a committed bump + rebuilt bundle stays green; stderr=' + (committed.stderr || '').trim())
  assert.ok(committed.stdout.includes('in sync'), 'the gate reports the bundle in sync; stdout=' + (committed.stdout || '').trim())

  // (c) Teeth: the version bump is committed but its rebuilt bundle is not.
  //     `pnpm run check` rebuilds first, so its build makes the bundle dirty;
  //     the gate must still fail — package.json alone is never a free pass.
  stage = 'c: committed bump without the rebuilt bundle'
  put(dir, 'package.json', manifest('1.0.2'))
  git(dir, 'add', 'package.json')
  const onlyManifest = git(dir, 'commit', '-q', '-m', 'bump 1.0.2 without rebuild')
  assert.strictEqual(onlyManifest.status, 0, 'fixture: the manifest-only commit succeeds; stderr=' + (onlyManifest.stderr || '').trim())
  put(dir, 'lib/client.js', bundle('1.0.2'))
  const stale = gate(dir, 'scripts/verify-fresh.mjs')
  assert.strictEqual(stale.status, 1, 'CONTROL: a committed bump without the rebuilt bundle is still stale; stderr=' + (stale.stderr || '').trim())
  assert.ok(stale.stderr.includes('lib/client.js is stale'), 'CONTROL: the stale message names the bundle; stderr=' + (stale.stderr || '').trim())

  console.log(JSON.stringify({
    gate: 'package.json is a build input',
    falseRed: 'bump+rebuild exit 0 (pre-fix control exit 1)',
    committed: 'bump+rebuild committed exit 0',
    teeth: 'committed bump without rebuilt bundle exit 1',
  }))
} finally {
  rmSync(dir, { recursive: true, force: true })
  rmSync(controlPath, { force: true })
}
process.exit(0)
