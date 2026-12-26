/**
 * 零外部依赖构建脚本：
 * 将 lib/client/styles/*.css 与各客户端 ESM 模块合并封装为 dsh 宿主兼容的经典注册脚本 lib/client/dsh.js。
 */
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const STYLE_FILES = [
  '../lib/client/styles/tokens.css',
  '../lib/client/styles/surface.css',
  '../lib/client/styles/telemetry.css',
  '../lib/client/styles/home-studio.css',
  '../lib/client/styles/model-picker.css',
  '../lib/client/styles/optics.css',
  '../lib/client/styles/motion.css',
  '../lib/client/styles/dock.css',
]

const CLIENT_MODULES = [
  '../lib/client/prefs.js',
  '../lib/client/telemetry-ui.js',
  '../lib/client/home-studio.js',
  '../lib/client/context-vial.js',
  '../lib/client/model-picker.js',
  '../lib/client/prism-rim.js',
  '../lib/client/conv-aura.js',
  '../lib/client/smooth-caret.js',
  '../lib/client/mascot.js',
  '../lib/client/ui-motion.js',
  '../lib/client/prism-dock.js',
  '../lib/client/index.js',
]

/** 剥离模块内的本地相对 import 语句与顶层 export 修饰符，便于封装进单闭包。 */
function stripModuleSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+['"]\.[^'"]+['"]\s*;?\s*$/gm, '')
    .replace(/^\s*export\s+const\s+\{\s*apply\b[\s\S]*?$/gm, '')
    .replace(/^\s*export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, '')
    .trim()
}

/** 渲染最终输出给 dsh 浏览器的经典脚本字符串。 */
export async function render() {
  const cssParts = await Promise.all(
    STYLE_FILES.map((rel) => readFile(new URL(rel, import.meta.url), 'utf8'))
  )
  const cssText = cssParts.join('\n\n')

  const jsParts = await Promise.all(
    CLIENT_MODULES.map(async (rel) => {
      const raw = await readFile(new URL(rel, import.meta.url), 'utf8')
      return `/* === ${rel.replace('../lib/client/', '')} === */\n${stripModuleSyntax(raw)}`
    })
  )

  return `/** 自动生成文件，请编辑 lib/client/* 源码后运行 npm run build。 */
;window.__ModuleLoader__.load({
  id: "dsh-obsidian-prism",
  factory: function () {
    "use strict";
    const __OP_BUNDLE_CSS__ = ${JSON.stringify(cssText)};
${jsParts.join('\n\n').split('\n').map((l) => (l ? '    ' + l : '')).join('\n')}
    return createClient({ cssText: __OP_BUNDLE_CSS__ });
  }
});
`
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const out = await render()
  await writeFile(new URL('../lib/client/dsh.js', import.meta.url), out, 'utf8')
}
