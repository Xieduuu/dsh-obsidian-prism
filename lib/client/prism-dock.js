/**
 * 右侧 Prism Dock 控制中心（快捷键 Alt+Shift+P）。
 * 集中管理主题预设、棱镜强调色、光学特效开关、字体栈与三源余额遥测。
 */

export function mountPrismDock(doc, prefsCtrl, telemetryCtrl, modelPickerCtrl, fetchImpl = globalThis.fetch) {
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
  let activeTab = 'appearance'
  let disposed = false
  let updateState = {
    phase: 'idle', // idle | checking | latest | available | updating | done | error
    text: '检查 GitHub 新版本',
    detail: '',
    behindCount: 0,
    hostChanged: false,
  }

  const trigger = doc.createElement('button')
  trigger.id = 'op-dock-trigger'
  trigger.type = 'button'
  trigger.textContent = '◈'
  trigger.setAttribute('title', '打开 Obsidian Prism 控制中心 (Alt+Shift+P)')

  const dock = doc.createElement('aside')
  dock.id = 'op-prism-dock'
  dock.setAttribute('data-open', '0')
  dock.setAttribute('aria-hidden', 'true')
  dock.setAttribute('role', 'dialog')
  dock.setAttribute('aria-label', 'Obsidian Prism 控制中心')
  let isOpen = false

  doc.body.appendChild(trigger)
  doc.body.appendChild(dock)

  function el(tag, cls, text) {
    const node = doc.createElement(tag)
    if (cls) node.className = cls
    if (text !== undefined) node.textContent = text
    return node
  }

  function renderPills(parent, title, key, choices, currentVal) {
    const box = el('div')
    box.appendChild(el('div', 'op-dk-sec-title', title))
    const wrap = el('div', 'op-dk-pills')
    for (const [val, label] of choices) {
      const btn = el('button', 'op-dk-pill', label)
      btn.type = 'button'
      if (String(currentVal) === String(val)) btn.setAttribute('data-active', '1')
      btn.addEventListener('click', () => {
        prefsCtrl.update({ [key]: val })
      })
      wrap.appendChild(btn)
    }
    box.appendChild(wrap)
    parent.appendChild(box)
  }

  function renderToggle(parent, label, key, value) {
    const row = el('div', 'op-dk-toggle-row')
    row.appendChild(el('span', 'op-dk-toggle-label', label))
    const sw = el('button', 'op-dk-switch', value ? '开' : '关')
    sw.type = 'button'
    sw.setAttribute('data-on', value ? '1' : '0')
    sw.addEventListener('click', () => {
      prefsCtrl.update({ [key]: !value })
    })
    row.appendChild(sw)
    parent.appendChild(row)
  }

  /** 密钥只保留在当前输入控件中，状态接口仅提供掩码。 */
  function renderCredentials(body) {
    const url = '/dsh-obsidian-prism/credentials'
    const section = el('section', 'op-dk-credentials')
    section.appendChild(el('strong', '', '账户凭据一键配置'))
    section.appendChild(el('small', '', '仅保存在本机，留空保留原值。清除后恢复宿主配置。'))
    body.appendChild(section)
    const cards = new Map()
    const providers = [
      ['aliyun', '阿里云 BSS', '推荐 RAM 只读权限 AliyunBSSReadOnlyAccess。', [
        ['aliyunAk', 'AccessKey ID'], ['aliyunSk', 'AccessKey Secret'],
        ['aliyunEndpoint', '端点（可选）'],
      ]],
      ['kimi', 'Kimi', '使用 Moonshot 中国站密钥。', [['kimiApiKey', 'Moonshot API Key']]],
      ['deepseek', 'DeepSeek（可选）', '优先使用 DeepSeek Harness 登录钱包，未登录时使用 API Key。', [['deepseekApiKey', 'API Key']]],
    ]

    function show(provider, state) {
      const card = cards.get(provider)
      const wallet = provider === 'deepseek' && telemetryCtrl?.getSnapshot?.()?.sources?.deepseek?.source === 'account'
      const mask = state.akMask || state.keyMask
      card.status.textContent = state.source === 'local'
        ? (state.configured ? '已配置 ' + mask : '本地配置不完整')
        : wallet ? '宿主登录钱包' : state.configured ? '已通过宿主配置' : '未配置'
      card.clear.disabled = state.source !== 'local'
      if (state.endpoint) card.inputs.aliyunEndpoint.placeholder = state.endpoint
    }

    for (const [provider, title, hint, fields] of providers) {
      const box = el('details', 'op-dk-credential')
      const summary = el('summary')
      const status = el('span', '', '正在读取…')
      summary.appendChild(el('b', '', title))
      summary.appendChild(status)
      box.appendChild(summary)
      box.appendChild(el('small', '', hint))
      const inputs = {}
      for (const [key, label] of fields) {
        const input = el('input')
        input.type = key === 'aliyunEndpoint' ? 'text' : 'password'
        input.autocomplete = input.type === 'password' ? 'new-password' : 'off'
        input.spellcheck = false
        input.placeholder = label
        input.setAttribute('aria-label', label)
        inputs[key] = input
        box.appendChild(input)
      }
      const actions = el('div', 'op-dk-actions')
      const save = el('button', 'op-dk-action-btn', '保存并刷新')
      const clear = el('button', 'op-dk-action-btn', '清除本地配置')
      const note = el('small', 'op-dk-feedback')
      note.setAttribute('role', 'status')
      save.type = clear.type = 'button'
      clear.disabled = true
      const card = { inputs, status, clear, changed: false }
      cards.set(provider, card)

      async function submit(action) {
        const payload = { provider, action }
        if (action === 'save') {
          for (const [key, input] of Object.entries(inputs)) {
            if (input.value?.trim()) payload[key] = input.value.trim()
          }
          if (Object.keys(payload).length === 2) {
            note.textContent = '请先填写要更新的字段。'
            return
          }
        }
        let saved = false
        const wasDisabled = clear.disabled
        save.disabled = clear.disabled = true
        note.textContent = '处理中…'
        try {
          const res = await fetchImpl(url, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload), redirect: 'error', cache: 'no-store',
          })
          if (!res.ok) {
            note.textContent = res.status === 400 ? '请检查输入与阿里云端点。' : '操作失败，请检查宿主授权与目录权限。'
            return
          }
          const result = await res.json()
          if (!result.ok) throw new Error()
          for (const input of Object.values(inputs)) input.value = ''
          saved = card.changed = true
          show(provider, result.credentials[provider])
          note.textContent = action === 'save' ? '已保存，正在刷新余额。' : '已清除本地配置。'
          telemetryCtrl?.refresh?.(true)
        } catch {
          note.textContent = '操作失败，请检查宿主连接。'
        } finally {
          save.disabled = false
          if (!saved) clear.disabled = wasDisabled
        }
      }
      save.addEventListener('click', () => submit('save'))
      clear.addEventListener('click', () => submit('clear'))
      actions.appendChild(save)
      actions.appendChild(clear)
      box.appendChild(actions)
      box.appendChild(note)
      section.appendChild(box)
    }

    async function loadStatus() {
      try {
        const res = await fetchImpl(url, { cache: 'no-store', redirect: 'error' })
        if (!res.ok) throw new Error()
        const result = await res.json()
        for (const [provider, card] of cards) {
          if (!card.changed) show(provider, result.credentials[provider])
        }
      } catch {
        for (const card of cards.values()) {
          if (!card.changed) card.status.textContent = '状态读取失败'
        }
      }
    }
    void loadStatus()
  }

  async function runCheckUpdate() {
    if (!fetchImpl || updateState.phase === 'checking' || updateState.phase === 'updating') return
    updateState = { ...updateState, phase: 'checking', text: '正在检查更新…', detail: '' }
    render()
    try {
      const res = await fetchImpl('/dsh-obsidian-prism/update', { cache: 'no-store' })
      const data = await res?.json?.()
      if (!data?.ok) {
        updateState = { phase: 'error', text: data?.error || '检查更新失败', detail: '', behindCount: 0, hostChanged: false }
      } else if (data.hasUpdate) {
        const verLabel = data.remoteVersion && data.remoteVersion !== data.localVersion
          ? `发现新版 v${data.remoteVersion} (+${data.behindCount})`
          : `发现 ${data.behindCount} 项新更新`
        updateState = {
          phase: 'available',
          text: verLabel,
          detail: [`当前 v${data.localVersion || '1.0.0'} (${data.localSha}) -> ${data.remoteSha}`, ...(data.commits || [])].join('\n'),
          behindCount: data.behindCount,
          hostChanged: false,
        }
      } else {
        const vStr = data.localVersion ? `v${data.localVersion}` : data.localSha
        updateState = {
          phase: 'latest',
          text: `已是最新 ${vStr}`,
          detail: `分支 ${data.branch || 'main'} · 提交 ${data.localSha}`,
          behindCount: 0,
          hostChanged: false,
        }
      }
    } catch {
      updateState = { phase: 'error', text: '检查更新失败，请确认已重启插件后端', detail: '', behindCount: 0, hostChanged: false }
    }
    if (!disposed && isOpen) render()
  }

  async function runApplyUpdate() {
    if (!fetchImpl || updateState.phase === 'updating') return
    updateState = { ...updateState, phase: 'updating', text: '正在拉取并重建插件…' }
    render()
    try {
      const res = await fetchImpl('/dsh-obsidian-prism/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
      })
      const data = await res?.json?.()
      if (!data?.ok) {
        updateState = { ...updateState, phase: 'error', text: data?.error || '一键更新失败' }
      } else if (!data.updated) {
        updateState = { phase: 'latest', text: data.message || '当前已是最新版本', detail: '', behindCount: 0, hostChanged: false }
      } else {
        updateState = {
          phase: 'done',
          text: data.message || `已更新至 ${data.afterSha}`,
          detail: (data.commits || []).join('\n'),
          behindCount: 0,
          hostChanged: Boolean(data.hostChanged),
        }
      }
    } catch {
      updateState = { ...updateState, phase: 'error', text: '一键更新请求失败，请检查网络或重启后端' }
    }
    if (!disposed && isOpen) render()
  }

  function renderUpdateBar() {
    const bar = el('div', 'op-dk-update-bar')
    const info = el('div', 'op-dk-update-info')
    const status = el('span', `op-dk-update-text is-${updateState.phase}`, updateState.text)
    if (updateState.detail) status.setAttribute('title', updateState.detail)
    info.appendChild(status)
    bar.appendChild(info)

    const btns = el('div', 'op-dk-update-btns')
    const busy = updateState.phase === 'checking' || updateState.phase === 'updating'

    if (updateState.phase === 'done' && !updateState.hostChanged) {
      const reloadBtn = el('button', 'op-dk-upd-btn is-primary', '立即刷新')
      reloadBtn.type = 'button'
      reloadBtn.addEventListener('click', () => {
        try { win?.location?.reload?.() } catch { /* 忽略 */ }
      })
      btns.appendChild(reloadBtn)
    } else if (updateState.phase === 'available') {
      const updBtn = el('button', 'op-dk-upd-btn is-primary', '一键更新')
      updBtn.type = 'button'
      updBtn.disabled = busy
      updBtn.addEventListener('click', () => { runApplyUpdate() })
      btns.appendChild(updBtn)
    } else {
      const chkBtn = el('button', 'op-dk-upd-btn', busy ? '处理中…' : '检查更新')
      chkBtn.type = 'button'
      chkBtn.disabled = busy
      chkBtn.addEventListener('click', () => { runCheckUpdate() })
      btns.appendChild(chkBtn)
    }

    bar.appendChild(btns)
    return bar
  }

  function render() {
    if (disposed || !isOpen) return
    const p = prefsCtrl.get()
    dock.replaceChildren()

    const head = el('div', 'op-dk-head')
    const brand = el('div', 'op-dk-brand')
    brand.appendChild(el('span', '', '◈ Obsidian Prism'))
    brand.appendChild(el('span', 'op-dk-badge', 'DSH'))
    const closeBtn = el('button', 'op-dk-close', 'Esc')
    closeBtn.type = 'button'
    closeBtn.addEventListener('click', close)
    head.appendChild(brand)
    head.appendChild(closeBtn)
    dock.appendChild(head)

    const tabs = el('div', 'op-dk-tabs')
    const tabItems = [
      ['appearance', '外观'],
      ['optics', '光学动效'],
      ['telemetry', '余额遥测'],
    ]
    for (const [id, label] of tabItems) {
      const btn = el('button', 'op-dk-tab', label)
      btn.type = 'button'
      if (activeTab === id) btn.setAttribute('data-active', '1')
      btn.addEventListener('click', () => {
        activeTab = id
        render()
      })
      tabs.appendChild(btn)
    }
    dock.appendChild(tabs)

    const body = el('div', 'op-dk-body')
    if (activeTab === 'appearance') {
      renderPills(body, '经典配色方案', 'palette', [
        ['obsidian', '黑曜深黑'],
        ['warm', '暖炭黑'],
        ['crystal', '冷调水晶'],
        ['alabaster', '暖玉纸感'],
        ['host', '宿主原色'],
      ], p.palette)

      renderPills(body, '明暗模式', 'themeOverride', [
        ['auto', '跟随宿主'],
        ['dark', '强制暗色'],
        ['light', '强制浅色'],
      ], p.themeOverride)

      renderPills(body, '棱镜强调色', 'accentTone', [
        ['follow', '跟随主题'],
        ['cobalt', '钴蓝'],
        ['iris', '鸢尾紫'],
        ['amber', '琥珀'],
        ['mono', '石墨灰'],
      ], p.accentTone)

      renderPills(body, '圆角风格', 'cornerStyle', [
        ['soft', '柔和'],
        ['balanced', '均衡'],
        ['sharp', '锐利'],
      ], p.cornerStyle)

      renderPills(body, '正文字体', 'proseFont', [
        ['default', '默认无衬线'],
        ['anthropic-serif', 'Anthropic 衬线'],
        ['noto-serif', '思源宋体'],
      ], p.proseFont)

      renderPills(body, '代码字体', 'codeFont', [
        ['default', '宿主默认'],
        ['jetbrains', 'JetBrains/Anthropic'],
        ['cascadia', 'Cascadia'],
        ['sfmono', 'SF Mono'],
      ], p.codeFont)
    } else if (activeTab === 'optics') {
      renderPills(body, '光学环境强度', 'ambientIntensity', [
        [0, '0%'],
        [35, '35%'],
        [70, '70%'],
        [100, '100%'],
      ], p.ambientIntensity)

      renderPills(body, '输入框底部对话极光强度', 'darkAura', [
        ['off', '关闭'],
        ['subtle', '微光'],
        ['balanced', '均衡'],
        ['vivid', '鲜明'],
      ], p.darkAura)

      renderPills(body, '性能档位', 'performanceMode', [
        ['balanced', '均衡'],
        ['quality', '高画质'],
        ['performance', '极简省电'],
      ], p.performanceMode)

      renderPills(body, '输入框桌宠伴侣', 'mascot', [
        ['deepy', '黑曜小鲸鱼'],
        ['off', '关闭'],
      ], p.mascot === 'off' ? 'off' : 'deepy')

      renderToggle(body, '鼠标追光棱镜描边 (Prism Rim)', 'prismRim', p.prismRim)
      renderToggle(body, '输入框底部对话极光 (Conv Aura)', 'convAura', p.convAura)
      renderToggle(body, '首页统计仪表盘 (Home Studio)', 'homeStudio', p.homeStudio)
      renderToggle(body, '首页跃海鲸鱼与深海微光', 'homeRipple', p.homeRipple)
      renderToggle(body, '丝滑输入光标', 'smoothCaret', p.smoothCaret)
      renderToggle(body, '流式文本柔和淡入', 'streamFade', p.streamFade)
      renderToggle(body, '无边框消息流与静谧 Diff', 'codexFlow', p.codexFlow)
    } else {
      renderToggle(body, '底部光学遥测栏与实体试管浮层', 'telemetryPill', p.telemetryPill)
      renderToggle(body, '星场滑块模型下拉菜单 (Alt+M)', 'prismModelPicker', p.prismModelPicker)
      renderToggle(body, 'DeepSeek 官方余额', 'sourceDeepSeek', p.sourceDeepSeek)
      renderToggle(body, '阿里云 BSS 余额/代金券', 'sourceAliyun', p.sourceAliyun)
      renderToggle(body, 'Kimi (Moonshot) 余额', 'sourceKimi', p.sourceKimi)

      const actions = el('div', 'op-dk-actions')
      const btnRefresh = el('button', 'op-dk-action-btn', '立即刷新余额')
      btnRefresh.type = 'button'
      btnRefresh.addEventListener('click', () => telemetryCtrl?.refresh?.(true))

      const btnMatrix = el('button', 'op-dk-action-btn', '打开模型菜单')
      btnMatrix.type = 'button'
      btnMatrix.addEventListener('click', () => {
        close()
        modelPickerCtrl?.open?.()
      })
      actions.appendChild(btnRefresh)
      actions.appendChild(btnMatrix)
      body.appendChild(actions)
      renderCredentials(body)
    }

    dock.appendChild(body)
    dock.appendChild(renderUpdateBar())

    const foot = el('div', 'op-dk-foot')
    foot.appendChild(el('span', '', '快捷键：Alt+Shift+P 面板 · Alt+M 模型'))
    foot.appendChild(el('span', '', '失焦自动 0fps 休眠'))
    dock.appendChild(foot)
  }

  function open(tabId) {
    if (['appearance', 'optics', 'telemetry'].includes(tabId)) activeTab = tabId
    if (disposed) return
    isOpen = true
    dock.setAttribute('data-open', '1')
    dock.setAttribute('aria-hidden', 'false')
    render()
  }

  function close() {
    isOpen = false
    for (const input of dock.querySelectorAll('input')) input.value = ''
    dock.setAttribute('data-open', '0')
    dock.setAttribute('aria-hidden', 'true')
  }

  function toggle() {
    if (!isOpen) open()
    else close()
  }

  const onKeyDown = (ev) => {
    if (ev.altKey && ev.shiftKey && !ev.ctrlKey && !ev.metaKey && String(ev.key).toLowerCase() === 'p') {
      ev.preventDefault?.()
      toggle()
    } else if (ev.key === 'Escape' && isOpen) {
      close()
    }
  }

  trigger.addEventListener('click', toggle)
  doc.addEventListener?.('keydown', onKeyDown)
  const unsubPrefs = prefsCtrl.subscribe(() => {
    if (isOpen) render()
  })

  function dispose() {
    if (disposed) return
    disposed = true
    unsubPrefs()
    doc.removeEventListener?.('keydown', onKeyDown)
    trigger.remove()
    dock.remove()
  }

  return { open, close, toggle, dispose }
}
