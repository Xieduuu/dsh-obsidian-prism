/**
 * 插件本地 Git 检查更新与一键拉取重建模块（零第三方依赖）。
 * 供 Host /dsh-obsidian-prism/update 路由使用，支持在控制中心可视化一键更新。
 */
import { execFile } from 'node:child_process'
import { readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const DEFAULT_REPO_ROOT = realpathSync(fileURLToPath(new URL('../../', import.meta.url)))

function runExec(cmd, args, cwd, timeoutMs = 45_000) {
  return execFileAsync(cmd, args, {
    cwd,
    encoding: 'utf8',
    timeout: timeoutMs,
    windowsHide: true,
  })
}

async function runGit(cwd, args, timeoutMs = 30_000) {
  const { stdout } = await runExec('git', args, cwd, timeoutMs)
  return String(stdout || '')
}

function readLocalVersion(cwd) {
  try {
    const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
    return typeof pkg?.version === 'string' && pkg.version.trim() ? pkg.version.trim() : '1.0.0'
  } catch {
    return '1.0.0'
  }
}

async function readRemoteVersion(cwd, branch) {
  try {
    const raw = await runGit(cwd, ['show', `origin/${branch}:package.json`], 8_000)
    const pkg = JSON.parse(raw)
    return typeof pkg?.version === 'string' && pkg.version.trim() ? pkg.version.trim() : ''
  } catch {
    return ''
  }
}

/**
 * 检查远端 Git 仓库是否存在可更新的新提交（只读，不改动本地文件）。
 * @param {{repoRoot?: string}} [options]
 */
export async function checkForUpdate(options = {}) {
  const cwd = options.repoRoot || DEFAULT_REPO_ROOT
  try {
    await runGit(cwd, ['rev-parse', '--is-inside-work-tree'], 8_000)
  } catch {
    return {
      ok: false,
      supported: false,
      error: '当前插件目录不是 Git 仓库，无法自动检查更新',
    }
  }

  try {
    const branch = (await runGit(cwd, ['rev-parse', '--abbrev-ref', 'HEAD'], 8_000)).trim()
    if (!branch || branch === 'HEAD') {
      return { ok: false, supported: false, error: '当前处于游离 HEAD 状态，请先切回 main 分支' }
    }
    const localVersion = readLocalVersion(cwd)
    const localSha = (await runGit(cwd, ['rev-parse', '--short', 'HEAD'], 8_000)).trim()
    const dirty = Boolean((await runGit(cwd, ['status', '--porcelain'], 8_000)).trim())

    await runGit(cwd, ['fetch', '--quiet', 'origin', branch], 25_000)
    const remoteSha = (await runGit(cwd, ['rev-parse', '--short', `origin/${branch}`], 8_000)).trim()
    const remoteVersion = (await readRemoteVersion(cwd, branch)) || localVersion
    const behindCount = Number((await runGit(cwd, ['rev-list', '--count', `HEAD..origin/${branch}`], 8_000)).trim() || '0')
    const commitsRaw = behindCount > 0
      ? (await runGit(cwd, ['log', '--oneline', '-n', '5', `HEAD..origin/${branch}`], 8_000)).trim()
      : ''
    const commits = commitsRaw ? commitsRaw.split(/\r?\n/).filter(Boolean) : []

    return {
      ok: true,
      supported: true,
      branch,
      localVersion,
      remoteVersion,
      localSha,
      remoteSha,
      behindCount,
      hasUpdate: behindCount > 0,
      dirty,
      commits,
      checkedAt: Date.now(),
    }
  } catch (err) {
    return {
      ok: false,
      supported: true,
      error: err?.code === 'ETIMEDOUT' ? '连接 GitHub 超时，请检查网络或代理后重试' : '检查更新失败，请确认网络与 Git 可用',
    }
  }
}

let activeUpdateJob = null

/**
 * 执行本地一键更新：git pull --ff-only + 重新打包 lib/client/dsh.js。
 * 并发调用复用同一在途任务，防止重复拉取冲突。
 * @param {{repoRoot?: string, stash?: boolean}} [options]
 */
export async function applyUpdate(options = {}) {
  if (activeUpdateJob) return activeUpdateJob
  activeUpdateJob = (async () => {
    const cwd = options.repoRoot || DEFAULT_REPO_ROOT
    const check = await checkForUpdate({ repoRoot: cwd })
    if (!check.ok) return check
    if (!check.hasUpdate) {
      return {
        ok: true,
        updated: false,
        version: check.localVersion,
        beforeSha: check.localSha,
        afterSha: check.localSha,
        hostChanged: false,
        message: `已是最新 v${check.localVersion}`,
      }
    }
    if (check.dirty && !options.stash) {
      return {
        ok: false,
        dirty: true,
        error: '检测到本地有未提交修改，已中止更新以防覆盖（可在终端运行 node scripts/update.mjs --stash）',
      }
    }

    let stashed = false
    try {
      if (check.dirty && options.stash) {
        await runGit(cwd, ['stash', 'push', '-u', '-m', `dsh-obsidian-prism auto-update ${Date.now()}`], 15_000)
        stashed = true
      }

      const changedRaw = await runGit(cwd, ['diff', '--name-only', `HEAD..origin/${check.branch}`], 10_000)
      const changedFiles = changedRaw.split(/\r?\n/).filter(Boolean)

      await runGit(cwd, ['pull', '--ff-only', 'origin', check.branch], 35_000)
      await runExec(process.execPath, [join(cwd, 'scripts', 'build.mjs')], cwd, 30_000)

      const afterVersion = readLocalVersion(cwd)
      const afterSha = (await runGit(cwd, ['rev-parse', '--short', 'HEAD'], 8_000)).trim()
      const hostChanged = changedFiles.some(
        (f) => f.startsWith('lib/host/') || f === 'cordis.patch.yml' || f === 'package.json'
      )

      return {
        ok: true,
        updated: true,
        version: afterVersion,
        beforeSha: check.localSha,
        afterSha,
        hostChanged,
        changedFiles,
        commits: check.commits,
        message: hostChanged
          ? `已更新至 v${afterVersion}（含后端改动，请彻底重启生效）`
          : `已更新至 v${afterVersion}，点击「立即刷新」生效`,
      }
    } catch (err) {
      return {
        ok: false,
        error: err?.code === 'ETIMEDOUT' ? '拉取更新超时，请检查网络后重试' : '拉取或构建失败，请检查本地 Git 分支状态',
      }
    } finally {
      if (stashed) {
        try { await runGit(cwd, ['stash', 'pop'], 15_000) } catch { /* 保留在 stash 列表中供人工处理 */ }
      }
    }
  })()

  try {
    return await activeUpdateJob
  } finally {
    activeUpdateJob = null
  }
}
