import { parseArgs } from 'node:util'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'
import {
  lstatSync, mkdirSync, readFileSync, realpathSync, renameSync, rmdirSync,
  symlinkSync, unlinkSync, writeFileSync,
} from 'node:fs'

const name = 'dsh-obsidian-prism'
const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)))
const help = `用法：node scripts/install.mjs [选项]
  --dsh-home <目录>  指定现有 DSH_HOME
  --profile <名称>   默认 desktop
  --dry-run          只预览，不写入
  --uninstall        仅移除本脚本管理的链接与配置，保留数据和备份
  --help             显示帮助
安装后请保留源码目录，并重启对应的 DSH profile。`

function inspect(path) {
  try { return lstatSync(path) }
  catch (err) {
    if (err.code !== 'ENOENT') throw err
  }
}

function checkDir(path) {
  const info = inspect(path)
  if (info && !info.isDirectory()) throw new Error('目录不是普通目录或存在链接，请检查 profile。')
  return Boolean(info)
}

function findHome(explicit) {
  const candidates = explicit !== undefined ? [explicit] : [
    process.env.DSH_HOME,
    process.platform === 'win32' && 'D:/dsh-home',
    join(homedir(), '.dsh'), join(homedir(), 'dsh-home'),
  ]
  for (const path of candidates) {
    if (path && inspect(resolve(path)) && checkDir(realpathSync(resolve(path)))) return realpathSync(resolve(path))
  }
  throw new Error('未找到 DSH_HOME，请用 --dsh-home 指定现有目录。')
}

/** 仅追加独立的 Cordis 列表项，不改写用户已有的 YAML。 */
function plan(before, exists, uninstall, linked) {
  const eol = before.includes('\r\n') ? '\r\n' : '\n'
  const patch = readFileSync(join(root, 'cordis.patch.yml'), 'utf8').trimEnd().replace(/\r?\n/g, eol)
  const marker = '# >>> ' + name + ' '
  const block = (kind) => (kind === 'existing' ? eol : '') + marker + kind + eol +
    patch + eol + '# <<< ' + name + eol
  const kind = ['existing', 'new'].find(k => before.includes(block(k)))
  if (kind) {
    const start = before.indexOf(block(kind))
    const prefix = before.slice(0, start)
    const suffix = before.slice(start + block(kind).length)
    // 用户可能紧接着托管块继续写入列表项，卸载时保留行边界。
    const needsBreak = prefix && suffix && !prefix.endsWith('\n') && !/^[\r\n]/.test(suffix)
    const rest = prefix + (needsBreak ? eol : '') + suffix
    if (rest.includes(name) || rest.includes('ui-skin-obsidian-prism')) throw new Error('存在重复插件配置，请手动检查。')
    if (!uninstall) return { after: before }
    if (!linked) throw new Error('缺少本脚本的链接，已保留配置。')
    return { after: rest, remove: kind === 'new' && !rest }
  }
  if (before.includes(name) || before.includes('ui-skin-obsidian-prism') || linked) {
    throw new Error('发现未托管的链接或配置，或托管区块已修改，已停止。')
  }
  if (uninstall) return { after: before }
  const content = before.replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => !/^\s*(#|$)/.test(line))
  if (content.some(line => !/^(?:-\s|-$| +\S)/.test(line)) || (content.length && !content[0].startsWith('-'))) {
    throw new Error('cordis.patch.yml 不是可安全追加的块列表，已停止。')
  }
  return { after: before + block(exists ? 'existing' : 'new') }
}

function main() {
  const { values } = parseArgs({ options: {
    'dsh-home': { type: 'string' }, profile: { type: 'string', default: 'desktop' },
    'dry-run': { type: 'boolean' }, uninstall: { type: 'boolean' }, help: { type: 'boolean' },
  } })
  if (values.help) return console.log(help)
  const { profile, uninstall } = values
  if (!/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u.test(profile) || profile.endsWith('.')) throw new Error('profile 名称无效。')
  const home = findHome(values['dsh-home'])
  const profiles = join(home, 'profiles')
  const dir = join(profiles, profile)
  const modules = join(dir, 'node_modules')
  const missing = [profiles, dir, modules].filter(path => !checkDir(path))
  const target = join(modules, name)
  const file = join(dir, 'cordis.patch.yml')
  const linked = inspect(target)
  if (linked && (!linked.isSymbolicLink() || realpathSync(target) !== root)) throw new Error('同名目标已存在，拒绝覆盖或删除。')
  const info = inspect(file)
  if (info && !info.isFile()) throw new Error('配置文件类型异常。')
  const read = () => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(readFileSync(file))
  const before = info ? read() : ''
  const { after, remove } = plan(before, Boolean(info), uninstall, linked)
  const change = before !== after
  console.log((values['dry-run'] ? '预览 · ' : '') + (uninstall ? '卸载 ' : '安装 ') + target)
  if (!change && Boolean(linked) === !uninstall) return console.log('无需更改。')
  if (change) console.log((info ? '备份并更新 ' : '创建 ') + file)
  if (values['dry-run']) return

  const id = randomUUID()
  const temp = file + '.' + id + '.tmp'
  const backup = file + '.' + id + '.bak'
  const link = () => symlinkSync(root, target, process.platform === 'win32' ? 'junction' : 'dir')
  let created = false
  let detached = false
  let staged = false
  try {
    for (const path of missing) mkdirSync(path)
    if (change && info) {
      writeFileSync(backup, before, { flag: 'wx', mode: 0o600 })
      console.log('备份 ' + backup)
    }
    if (change && !remove) {
      writeFileSync(temp, after, { flag: 'wx', mode: 0o600 })
      staged = true
    }
    if (uninstall) {
      unlinkSync(target)
      detached = true
    } else if (!linked) {
      link()
      created = true
    }
    if (change) {
      if (info ? read() !== before : inspect(file)) throw new Error('配置已变更，请重试。')
      if (remove) unlinkSync(file)
      else renameSync(temp, file)
      staged = false
    }
  } catch (err) {
    if (created) unlinkSync(target)
    if (detached) link()
    if (staged) unlinkSync(temp)
    for (const path of missing.reverse()) {
      try { rmdirSync(path) } catch { /* 保留非空目录 */ }
    }
    throw err
  }
  console.log('完成，请重启对应的 DSH profile。')
}

try { main() }
catch (err) {
  console.error(err.code ? '操作失败，请检查参数、路径及权限（' + err.code + '）。' : err.message)
  process.exitCode = 1
}
