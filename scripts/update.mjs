/**
 * dsh-obsidian-prism 零依赖本地一键更新脚本。
 * 自动从远端 Git 仓库拉取最新提交、重建前端单文件产物 lib/client/dsh.js，
 * 并按变更文件提示只需 Ctrl+R 热刷新或彻底重启 DeepSeek Harness。
 */
import { execFileSync } from 'node:child_process'
import { realpathSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)))
const help = `用法：node scripts/update.mjs [选项]
  --check        仅检查远端是否有新版本，不修改本地文件
  --stash        若本地有未提交改动，自动暂存后再拉取并尝试恢复
  --force-build  即使已是最新版本也强制重新构建 lib/client/dsh.js
  --help         显示帮助`

function runGit(args, options = {}) {
  return execFileSync('git', args, {
    cwd: root,
    encoding: 'utf8',
    stdio: options.inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
  })
}

function main() {
  const { values } = parseArgs({
    options: {
      check: { type: 'boolean' },
      stash: { type: 'boolean' },
      'force-build': { type: 'boolean' },
      help: { type: 'boolean' },
    },
  })
  if (values.help) return console.log(help)

  try {
    runGit(['rev-parse', '--is-inside-work-tree'])
  } catch {
    throw new Error('当前目录不是 Git 仓库，无法执行一键更新；请通过 git clone 安装后再使用本脚本。')
  }

  const branch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']).trim()
  if (!branch || branch === 'HEAD') {
    throw new Error('当前处于游离 HEAD 状态，请先切换到 main 分支后再更新。')
  }

  const beforeSha = runGit(['rev-parse', '--short', 'HEAD']).trim()
  console.log(`正在检查远端更新（当前分支 ${branch} @ ${beforeSha}）...`)
  runGit(['fetch', '--quiet', 'origin', branch])

  const behindCount = Number(runGit(['rev-list', '--count', `HEAD..origin/${branch}`]).trim() || '0')
  if (behindCount <= 0) {
    console.log(`当前已是最新版本（${beforeSha}）。`)
    if (values['force-build'] && !values.check) {
      execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { cwd: root, stdio: 'inherit' })
      console.log('已重新构建 lib/client/dsh.js。')
    }
    return
  }

  const pendingLog = runGit(['log', '--oneline', `HEAD..origin/${branch}`]).trim()
  console.log(`发现 ${behindCount} 个新提交：\n${pendingLog}`)
  if (values.check) {
    console.log('\n运行 `node scripts/update.mjs` 或 `npm run update` 即可一键更新。')
    return
  }

  const dirty = runGit(['status', '--porcelain']).trim()
  let stashed = false
  if (dirty) {
    if (!values.stash) {
      throw new Error('检测到本地有未提交的修改，已停止更新以防覆盖；如需自动暂存并更新，请加 --stash 参数。')
    }
    console.log('检测到本地修改，正在自动暂存（git stash）...')
    runGit(['stash', 'push', '-u', '-m', `dsh-obsidian-prism auto-update ${Date.now()}`])
    stashed = true
  }

  try {
    const changedFiles = runGit(['diff', '--name-only', `HEAD..origin/${branch}`])
      .split(/\r?\n/)
      .filter(Boolean)

    console.log('正在拉取最新代码（git pull --ff-only）...')
    runGit(['pull', '--ff-only', 'origin', branch], { inherit: true })

    console.log('正在重新构建客户端产物 lib/client/dsh.js...')
    execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { cwd: root, stdio: 'inherit' })

    const afterSha = runGit(['rev-parse', '--short', 'HEAD']).trim()
    const hostChanged = changedFiles.some((f) => f.startsWith('lib/host/') || f === 'cordis.patch.yml' || f === 'package.json')
    console.log(`\n更新完成：${beforeSha} -> ${afterSha}`)
    if (hostChanged) {
      console.log('提示：本次更新包含后端改动，请从 DeepSeek Harness 左上角「应用 → 退出」彻底重启后生效。')
    } else {
      console.log('提示：本次仅更新前端界面，在 DeepSeek Harness 中按 Ctrl+R 刷新即可生效。')
    }
  } finally {
    if (stashed) {
      console.log('正在恢复暂存的本地修改（git stash pop）...')
      try {
        runGit(['stash', 'pop'], { inherit: true })
      } catch {
        console.warn('恢复本地暂存时出现冲突，请手动执行 git stash list 查看并处理。')
      }
    }
  }
}

try {
  main()
} catch (err) {
  console.error('更新失败：' + (err?.message || err))
  process.exitCode = 1
}
