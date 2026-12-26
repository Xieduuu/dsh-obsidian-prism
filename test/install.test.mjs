import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

test('安装预览、备份、幂等、保留后续编辑和卸载', async t => {
  const home = await mkdtemp(join(tmpdir(), 'prism-install-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const run = (...args) => execFileSync(process.execPath, [
    fileURLToPath(new URL('../scripts/install.mjs', import.meta.url)),
    '--dsh-home', home, '--profile', 'demo', ...args,
  ], { stdio: 'pipe' })
  run('--dry-run')
  assert.deepEqual(await readdir(home), [])
  assert.throws(() => run('--profile', '..'))
  const profile = join(home, 'profiles', 'demo')
  const file = join(profile, 'cordis.patch.yml')
  const target = join(profile, 'node_modules', 'dsh-obsidian-prism')
  run()
  assert.equal(await realpath(target), await realpath(fileURLToPath(new URL('../', import.meta.url))))
  run('--uninstall')
  await assert.rejects(readFile(file), { code: 'ENOENT' })
  const original = '# demo\r\n- insert: []'
  await writeFile(file, original)
  run()
  run()
  const installed = await readFile(file, 'utf8')
  assert.equal(installed.split('name: dsh-obsidian-prism').length, 2)
  const backups = (await readdir(profile)).filter(f => f.endsWith('.bak'))
  const contents = await Promise.all(backups.map(f => readFile(join(profile, f), 'utf8')))
  assert.ok(contents.includes(original))
  await writeFile(file, installed + '# edited')
  run('--uninstall')
  assert.equal(await readFile(file, 'utf8'), original + '\r\n# edited')
  await mkdir(target)
  assert.throws(() => run())
  assert.deepEqual(await readdir(target), [])
})
