/** 自动生成文件，请编辑 lib/client/* 源码后运行 npm run build。 */
;window.__ModuleLoader__.load({
  id: "dsh-obsidian-prism",
  factory: function () {
    "use strict";
    const __OP_BUNDLE_CSS__ = "/* ============================================================================\n * Obsidian Prism L1 语义设计令牌层（4 套 Classic 预设 + 5 档棱镜强调色 + 圆角与字族）\n * 仅作用于 body[data-dsh-obsidian-prism=\"1\"]，卸载时零残留。\n * ============================================================================ */\n\n@font-face {\n  font-family: \"Anthropic Serif Web Text\";\n  src: url(\"/dsh-obsidian-prism/fonts/AnthropicSerifWebText.ttf\") format(\"truetype\");\n  font-weight: 300 700;\n  font-style: normal;\n  font-display: swap;\n}\n\n@font-face {\n  font-family: \"Anthropic Sans Web Text\";\n  src: url(\"/dsh-obsidian-prism/fonts/AnthropicSansWebText.ttf\") format(\"truetype\");\n  font-weight: 300 700;\n  font-style: normal;\n  font-display: swap;\n}\n\n@font-face {\n  font-family: \"Anthropic Mono Web\";\n  src: url(\"/dsh-obsidian-prism/fonts/AnthropicMonoWeb.ttf\") format(\"truetype\");\n  font-weight: 400 700;\n  font-style: normal;\n  font-display: swap;\n}\n\n/* 默认：Obsidian Dark（极暗冷调黑曜石） */\nbody[data-dsh-obsidian-prism=\"1\"] {\n  --op-bg-canvas: #0e0e11;\n  --op-bg-sidebar: #09090b;\n  --op-bg-elevated: rgba(19, 20, 24, 0.92);\n  --op-bg-card: rgba(21, 22, 27, 0.88);\n  --op-bg-popover: rgba(23, 24, 30, 0.96);\n  --op-bg-input: rgba(18, 19, 24, 0.90);\n  --op-bg-code: #111217;\n  --op-bg-code-banner: rgba(24, 26, 33, 0.92);\n  --op-bg-pill: rgba(255, 255, 255, 0.06);\n  --op-bg-hover: rgba(255, 255, 255, 0.10);\n  --op-bg-active: rgba(255, 255, 255, 0.14);\n\n  --op-border-subtle: rgba(255, 255, 255, 0.08);\n  --op-border-default: rgba(255, 255, 255, 0.14);\n  --op-border-strong: rgba(255, 255, 255, 0.24);\n  --op-glass-blur: 18px;\n  --op-glass-sheen: rgba(255, 255, 255, 0.06);\n  --op-shadow-surface: 0 10px 28px rgba(0, 0, 0, 0.42);\n  --op-shadow-popover: 0 20px 50px rgba(0, 0, 0, 0.60);\n\n  --op-text-primary: #f1f5f9;\n  --op-text-secondary: #cbd5e1;\n  --op-text-muted: #94a3b8;\n  --op-text-placeholder: #64748b;\n  --op-text-1: var(--op-text-primary);\n  --op-text-2: var(--op-text-secondary);\n  --op-text-3: var(--op-text-muted);\n\n  --op-accent: #60a5fa;\n  --op-accent-hover: #7bb6ff;\n  --op-accent-soft: rgba(96, 165, 250, 0.15);\n  --op-accent-border: rgba(96, 165, 250, 0.36);\n\n  --op-status-success: #34d399;\n  --op-status-warning: #fbbf24;\n  --op-status-error: #f87171;\n  --op-diff-add-bg: rgba(16, 185, 129, 0.09);\n  --op-diff-add-rail: #10b981;\n  --op-diff-del-bg: rgba(248, 113, 113, 0.10);\n  --op-diff-del-rail: #ef4444;\n\n  --op-rim-gradient: linear-gradient(90deg, #60a5fa, #a78bfa, #38bdf8);\n  --op-rim-opacity: 0.78;\n  --op-rim-glow: 0 0 18px rgba(96, 165, 250, 0.36);\n\n  /* 默认 soft 柔和圆角（与用户 AGY 配置对齐） */\n  --op-radius-xs: 6px;\n  --op-radius-sm: 10px;\n  --op-radius-md: 14px;\n  --op-radius-lg: 18px;\n  --op-radius-xl: 22px;\n  --op-radius-composer: 20px;\n}\n\n/* 预设 2：Warm Charcoal（暖炭黑） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"][data-op-palette=\"warm\"] {\n  --op-bg-canvas: #141413;\n  --op-bg-sidebar: #10100f;\n  --op-bg-elevated: rgba(31, 27, 24, 0.92);\n  --op-bg-card: rgba(38, 33, 29, 0.88);\n  --op-bg-popover: rgba(33, 29, 25, 0.96);\n  --op-bg-input: rgba(30, 26, 23, 0.92);\n  --op-bg-code: #1a1715;\n  --op-bg-code-banner: rgba(38, 33, 29, 0.92);\n  --op-bg-pill: rgba(244, 232, 214, 0.07);\n  --op-bg-hover: rgba(244, 232, 214, 0.12);\n  --op-bg-active: rgba(244, 232, 214, 0.16);\n\n  --op-border-subtle: rgba(244, 232, 214, 0.08);\n  --op-border-default: rgba(244, 232, 214, 0.15);\n  --op-border-strong: rgba(244, 232, 214, 0.25);\n  --op-glass-sheen: rgba(255, 244, 228, 0.05);\n  --op-shadow-surface: 0 10px 28px rgba(10, 7, 4, 0.46);\n  --op-shadow-popover: 0 20px 50px rgba(8, 6, 3, 0.62);\n\n  --op-text-primary: #f5efe6;\n  --op-text-secondary: #d7cdc0;\n  --op-text-muted: #a6998a;\n  --op-text-placeholder: #7a6f63;\n\n  --op-accent: #e08a58;\n  --op-accent-hover: #eb9d6f;\n  --op-accent-soft: rgba(224, 138, 88, 0.16);\n  --op-accent-border: rgba(224, 138, 88, 0.36);\n\n  --op-rim-gradient: linear-gradient(90deg, #e08a58, #eab34d, #d97757);\n  --op-rim-glow: 0 0 18px rgba(224, 138, 88, 0.32);\n}\n\n/* 预设 3：Daylight Crystal（浅色冷调水晶） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] {\n  --op-bg-canvas: #f4f7fb;\n  --op-bg-sidebar: #e8eef6;\n  --op-bg-elevated: rgba(255, 255, 255, 0.92);\n  --op-bg-card: rgba(255, 255, 255, 0.84);\n  --op-bg-popover: rgba(255, 255, 255, 0.97);\n  --op-bg-input: rgba(255, 255, 255, 0.92);\n  --op-bg-code: #edf2f9;\n  --op-bg-code-banner: rgba(232, 238, 246, 0.92);\n  --op-bg-pill: rgba(15, 23, 42, 0.05);\n  --op-bg-hover: rgba(15, 23, 42, 0.08);\n  --op-bg-active: rgba(15, 23, 42, 0.12);\n\n  --op-border-subtle: rgba(15, 23, 42, 0.07);\n  --op-border-default: rgba(15, 23, 42, 0.13);\n  --op-border-strong: rgba(15, 23, 42, 0.22);\n  --op-glass-blur: 16px;\n  --op-glass-sheen: rgba(255, 255, 255, 0.68);\n  --op-shadow-surface: 0 8px 24px rgba(15, 23, 42, 0.08);\n  --op-shadow-popover: 0 18px 44px rgba(15, 23, 42, 0.14);\n\n  --op-text-primary: #0f172a;\n  --op-text-secondary: #334155;\n  --op-text-muted: #64748b;\n  --op-text-placeholder: #94a3b8;\n\n  --op-accent: #2563eb;\n  --op-accent-hover: #1d4ed8;\n  --op-accent-soft: rgba(37, 99, 235, 0.11);\n  --op-accent-border: rgba(37, 99, 235, 0.28);\n\n  --op-status-success: #10b981;\n  --op-status-warning: #d97706;\n  --op-status-error: #dc2626;\n  --op-diff-add-bg: rgba(16, 185, 129, 0.10);\n  --op-diff-add-rail: #059669;\n  --op-diff-del-bg: rgba(220, 38, 38, 0.09);\n  --op-diff-del-rail: #dc2626;\n\n  --op-rim-gradient: linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4);\n  --op-rim-opacity: 0.68;\n  --op-rim-glow: 0 0 14px rgba(37, 99, 235, 0.22);\n}\n\n/* 预设 4：Warm Alabaster（浅色暖玉纸感） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-palette=\"alabaster\"],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-palette=\"warm\"] {\n  --op-bg-canvas: #f6f4ee;\n  --op-bg-sidebar: #ebe6dc;\n  --op-bg-elevated: rgba(253, 249, 243, 0.94);\n  --op-bg-card: rgba(255, 252, 247, 0.88);\n  --op-bg-popover: rgba(253, 249, 242, 0.98);\n  --op-bg-input: rgba(255, 252, 247, 0.94);\n  --op-bg-code: #efeae0;\n  --op-bg-code-banner: rgba(235, 230, 220, 0.92);\n  --op-bg-pill: rgba(68, 52, 36, 0.06);\n  --op-bg-hover: rgba(68, 52, 36, 0.10);\n  --op-bg-active: rgba(68, 52, 36, 0.14);\n\n  --op-border-subtle: rgba(68, 52, 36, 0.08);\n  --op-border-default: rgba(68, 52, 36, 0.14);\n  --op-border-strong: rgba(68, 52, 36, 0.24);\n  --op-glass-blur: 14px;\n  --op-glass-sheen: rgba(255, 252, 246, 0.72);\n  --op-shadow-surface: 0 8px 24px rgba(56, 42, 26, 0.07);\n  --op-shadow-popover: 0 18px 44px rgba(56, 42, 26, 0.13);\n\n  --op-text-primary: #29221c;\n  --op-text-secondary: #53473b;\n  --op-text-muted: #7c6f62;\n  --op-text-placeholder: #a49688;\n\n  --op-accent: #c96a3a;\n  --op-accent-hover: #b55a2c;\n  --op-accent-soft: rgba(201, 106, 58, 0.12);\n  --op-accent-border: rgba(201, 106, 58, 0.30);\n\n  --op-rim-gradient: linear-gradient(90deg, #d97745, #eab308, #e08a58);\n  --op-rim-glow: 0 0 14px rgba(201, 106, 58, 0.20);\n}\n\n/* 5 档棱镜强调色覆写（follow 使用各主题自带强调色） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-accent=\"cobalt\"] {\n  --op-accent: #60a5fa;\n  --op-accent-hover: #93c5fd;\n  --op-accent-soft: rgba(96, 165, 250, 0.16);\n  --op-accent-border: rgba(96, 165, 250, 0.38);\n  --op-rim-gradient: linear-gradient(90deg, #7ce2ff, #4285f4, #1b49b2);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-accent=\"iris\"] {\n  --op-accent: #a78bfa;\n  --op-accent-hover: #c4b5fd;\n  --op-accent-soft: rgba(167, 139, 250, 0.16);\n  --op-accent-border: rgba(167, 139, 250, 0.38);\n  --op-rim-gradient: linear-gradient(90deg, #ddd6fe, #a58af8, #6d28d9);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-accent=\"amber\"] {\n  --op-accent: #f59e0b;\n  --op-accent-hover: #fbbf24;\n  --op-accent-soft: rgba(245, 158, 11, 0.16);\n  --op-accent-border: rgba(245, 158, 11, 0.38);\n  --op-rim-gradient: linear-gradient(90deg, #fde68a, #f2b84b, #d97706);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-accent=\"mono\"] {\n  --op-accent: #cbd5e1;\n  --op-accent-hover: #f8fafc;\n  --op-accent-soft: rgba(148, 163, 184, 0.16);\n  --op-accent-border: rgba(148, 163, 184, 0.34);\n  --op-rim-gradient: linear-gradient(90deg, #f8fafc, #94a3b8, #475569);\n}\n\n/* 浅色模式下的 5 档强调色高对比度修正（避免亮色在白底上过浅） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-accent=\"cobalt\"] {\n  --op-accent: #2563eb;\n  --op-accent-hover: #1d4ed8;\n  --op-accent-soft: rgba(37, 99, 235, 0.11);\n  --op-accent-border: rgba(37, 99, 235, 0.30);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-accent=\"iris\"] {\n  --op-accent: #7c3aed;\n  --op-accent-hover: #6d28d9;\n  --op-accent-soft: rgba(124, 58, 237, 0.11);\n  --op-accent-border: rgba(124, 58, 237, 0.30);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-accent=\"amber\"] {\n  --op-accent: #d97706;\n  --op-accent-hover: #b45309;\n  --op-accent-soft: rgba(217, 119, 6, 0.12);\n  --op-accent-border: rgba(217, 119, 6, 0.32);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-accent=\"mono\"] {\n  --op-accent: #475569;\n  --op-accent-hover: #334155;\n  --op-accent-soft: rgba(71, 85, 105, 0.12);\n  --op-accent-border: rgba(71, 85, 105, 0.30);\n  --op-rim-gradient: linear-gradient(90deg, #334155, #64748b, #94a3b8);\n}\n\n/* 圆角风格覆写 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-corner=\"sharp\"] {\n  --op-radius-xs: 3px;\n  --op-radius-sm: 5px;\n  --op-radius-md: 8px;\n  --op-radius-lg: 10px;\n  --op-radius-xl: 12px;\n  --op-radius-composer: 12px;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-corner=\"balanced\"] {\n  --op-radius-xs: 4px;\n  --op-radius-sm: 8px;\n  --op-radius-md: 12px;\n  --op-radius-lg: 14px;\n  --op-radius-xl: 18px;\n  --op-radius-composer: 16px;\n}\n\n/* 可选正文与代码字族（含中文衬线回退） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-prose-font=\"anthropic-serif\"] {\n  --dsw-font-family: \"Anthropic Serif Web Text\", \"Noto Serif SC\", \"Source Han Serif SC\", \"Songti SC\", Georgia, serif;\n  --dsh-font-family-text: var(--dsw-font-family);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-prose-font=\"noto-serif\"] {\n  --dsw-font-family: \"Noto Serif SC\", \"Source Han Serif SC\", \"Songti SC\", Georgia, serif;\n  --dsh-font-family-text: var(--dsw-font-family);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-code-font=\"jetbrains\"] {\n  --ds-font-family-code: \"Anthropic Mono Web\", \"JetBrains Mono\", ui-monospace, Consolas, monospace;\n  --dsh-font-family-code: var(--ds-font-family-code);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-code-font=\"cascadia\"] {\n  --ds-font-family-code: \"Cascadia Code\", \"Anthropic Mono Web\", Consolas, monospace;\n  --dsh-font-family-code: var(--ds-font-family-code);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-code-font=\"sfmono\"] {\n  --ds-font-family-code: \"SF Mono\", \"Anthropic Mono Web\", Menlo, Consolas, monospace;\n  --dsh-font-family-code: var(--ds-font-family-code);\n}\n\n\n/* ============================================================================\n * Obsidian Prism L2 宿主变量映射与核心视觉材质重塑层\n * 严格避免宽泛通配符与深层嵌套选择器，保障长会话流式渲染流畅度。\n * ============================================================================ */\n\n/* 1. 宿主语义变量全量映射（覆盖亮/暗两套基线，防止出现割裂底色） */\nbody[data-dsh-obsidian-prism=\"1\"]:not([data-op-palette=\"host\"]),\nbody[data-dsh-obsidian-prism=\"1\"][data-ds-dark-theme]:not([data-op-palette=\"host\"]) {\n  --dsw-alias-bg-base: var(--op-bg-canvas);\n  --dsw-alias-bg-document-preview: var(--op-bg-canvas);\n  --dsw-alias-bg-layer-1: var(--op-bg-elevated);\n  --dsw-alias-bg-layer-2: var(--op-bg-card);\n  --dsw-alias-bg-layer-3: var(--op-bg-popover);\n  --dsw-alias-bg-overlay: var(--op-bg-popover);\n  --dsw-alias-bg-module-platform: var(--op-bg-card);\n  --dsw-alias-card-fill: var(--op-bg-card);\n  --dsw-alias-card-fill-hover: var(--op-bg-hover);\n\n  --dsw-specific-sidebar-fill: var(--op-bg-sidebar);\n  --dsw-specific-sidebar-nav-item-active: var(--op-bg-active);\n  --dsw-specific-sidebar-nav-item-active-accent: var(--op-accent-soft);\n  --dsw-specific-input-major: var(--op-bg-input);\n  --dsw-specific-menu: var(--op-bg-popover);\n  --dsw-menu-surface-fill: var(--op-bg-popover);\n  --dsw-alias-menu-group-header-fill: var(--op-bg-elevated);\n  --dsw-specific-selector: var(--op-bg-pill);\n  --dsw-specific-bubble: var(--op-bg-card);\n  --dsw-specific-bubble-highlight: var(--op-accent-soft);\n  --dsw-specific-tip: var(--op-bg-elevated);\n\n  --dsw-alias-border-l1: var(--op-border-subtle);\n  --dsw-alias-border-l2: var(--op-border-default);\n  --dsw-alias-border-l2-darkmode-thin: var(--op-border-subtle);\n  --dsw-alias-border-l3: var(--op-border-default);\n  --dsw-alias-border-l4: var(--op-border-strong);\n  --dsw-alias-border-selected: var(--op-accent-border);\n\n  --dsw-alias-label-primary: var(--op-text-primary);\n  --dsw-alias-label-primary-bluish: var(--op-text-primary);\n  --dsw-alias-label-primary-dimmed: var(--op-text-secondary);\n  --dsw-alias-label-secondary: var(--op-text-secondary);\n  --dsw-alias-label-tertiary: var(--op-text-muted);\n  --dsw-alias-label-caption: var(--op-text-placeholder);\n\n  --dsw-alias-brand-primary: var(--op-accent);\n  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--op-accent);\n  --dsw-alias-brand-text: var(--op-accent);\n  --dsw-alias-link: var(--op-accent);\n  --dsw-alias-trajectory-accent: var(--op-accent);\n  --dsw-alias-button-info-fill: var(--op-accent);\n  --dsw-alias-button-info-hover: var(--op-accent-hover);\n\n  --dsw-alias-interactive-bg-hover: var(--op-bg-hover);\n  --dsw-alias-interactive-bg-active: var(--op-bg-active);\n  --dsw-alias-interactive-bg-hover-solid: var(--op-bg-hover);\n  --dsw-alias-interactive-bg-hover-accent: var(--op-accent-soft);\n\n  --dsw-alias-markdown-code-block: var(--op-bg-code);\n  --dsw-alias-markdown-code-block-banner: var(--op-bg-code-banner);\n  --dsw-alias-markdown-inline-code: var(--op-bg-pill);\n  --dsw-alias-markdown-tag: var(--op-bg-pill);\n  --dsw-alias-file-diff-added-bg: var(--op-diff-add-bg);\n  --dsw-alias-file-diff-added-gutter: var(--op-diff-add-bg);\n  --dsw-alias-file-diff-added-marker: var(--op-diff-add-rail);\n  --dsw-alias-file-diff-deleted-bg: var(--op-diff-del-bg);\n  --dsw-alias-file-diff-deleted-gutter: var(--op-diff-del-bg);\n  --dsw-alias-file-diff-deleted-marker: var(--op-diff-del-rail);\n  --dsw-alias-code-diff-added: var(--op-diff-add-bg);\n  --dsw-alias-code-diff-deleted: var(--op-diff-del-bg);\n\n  --dsw-alias-state-success-primary: var(--op-status-success);\n  --dsw-alias-state-warn-primary: var(--op-status-warning);\n  --dsw-alias-state-error-primary: var(--op-status-error);\n\n  --dsw-radius-xs: var(--op-radius-xs);\n  --dsw-radius-sm: var(--op-radius-sm);\n  --dsw-radius-md: var(--op-radius-md);\n  --dsw-radius-lg: var(--op-radius-lg);\n  --dsw-radius-xl: var(--op-radius-xl);\n\n  background-color: var(--op-bg-canvas);\n  color: var(--op-text-primary);\n}\n\n/* 2. 侧栏与会话树项：1:1 复刻原版黑曜棱镜玻璃药丸、独立发光灯柱与全光谱运行中流光 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-sidebar-scrollport] {\n  scrollbar-width: thin;\n  scrollbar-color: var(--op-border-default) transparent;\n}\n\n@keyframes op-prism-bar-flow {\n  0% { background-position: 50% 0%; }\n  100% { background-position: 50% 200%; }\n}\n\n@keyframes op-running-aura-pulse {\n  0%, 100% { opacity: 0.58; transform: translateY(-50%) scale(1); }\n  50% { opacity: 0.92; transform: translateY(-50%) scale(1.12); }\n}\n\n@keyframes op-warning-bar-pulse {\n  0%, 100% { opacity: 0.65; }\n  50% { opacity: 1; }\n}\n\n/* 工作区文件夹行平滑圆角悬停 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"]:not([data-row-key^=\"session:\"]) {\n  border-radius: 10px;\n  transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* 会话行基础结构与丝滑弹性交互 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"] {\n  position: relative;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  overflow: hidden;\n  transition:\n    background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),\n    border-color 180ms cubic-bezier(0.22, 1, 0.36, 1),\n    box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 120ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:active {\n  transform: scale(0.986);\n}\n\n/* 独立垂直发光圆头灯柱（默认隐身居中收缩，悬停/选中/运行中丝滑弹展） */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]::before {\n  content: \"\";\n  position: absolute;\n  left: 5px;\n  top: 50%;\n  width: 3.5px;\n  height: 58%;\n  min-height: 16px;\n  max-height: 24px;\n  border-radius: 999px;\n  pointer-events: none;\n  z-index: 2;\n  opacity: 0;\n  transform: translateY(-50%) scaleY(0.35);\n  background: linear-gradient(180deg, #93c5fd 0%, #60a5fa 55%, #3b82f6 100%);\n  box-shadow: 0 0 8px rgba(96, 165, 250, 0.65);\n  transition:\n    opacity 180ms ease,\n    transform 260ms cubic-bezier(0.22, 1.34, 0.36, 1),\n    box-shadow 220ms ease;\n}\n\n/* 左端体积光晕弥散层（模拟真实灯柱照亮熏黑玻璃内壁的散射感） */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]::after {\n  content: \"\";\n  position: absolute;\n  left: -12px;\n  top: 50%;\n  width: 92px;\n  height: 64px;\n  border-radius: 50%;\n  pointer-events: none;\n  z-index: 0;\n  opacity: 0;\n  transform: translateY(-50%) scale(0.85);\n  background: radial-gradient(ellipse at 20% 50%, rgba(96, 165, 250, 0.28) 0%, rgba(59, 130, 246, 0.10) 48%, transparent 76%);\n  transition: opacity 220ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* 未选中行悬停：微弱玻璃底 + 柔和灯柱预亮 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:hover:not([aria-selected=\"true\"]) {\n  background: rgba(255, 255, 255, 0.05);\n  border-color: rgba(255, 255, 255, 0.06);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:hover:not([aria-selected=\"true\"])::before {\n  opacity: 0.48;\n  transform: translateY(-50%) scaleY(0.68);\n}\n\n/* 选中会话态（1:1 复刻图 2 熏黑玻璃药丸 + 独立蓝光灯柱 + 左端蓝晕） */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"][aria-selected=\"true\"] {\n  border-color: rgba(255, 255, 255, 0.14);\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.045) 100%);\n  box-shadow:\n    0 4px 16px rgba(0, 0, 0, 0.36),\n    inset 0 1px 0 rgba(255, 255, 255, 0.10);\n  font-weight: 600;\n  color: var(--op-text-primary, #f8fafc);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:hover:not([aria-selected=\"true\"]) {\n  background: rgba(15, 23, 42, 0.055);\n  border-color: rgba(15, 23, 42, 0.08);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"treeitem\"][data-row-key^=\"session:\"][aria-selected=\"true\"] {\n  border-color: rgba(37, 99, 235, 0.22);\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(241, 245, 255, 0.84) 100%);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:has([data-state=\"ongoing\"]) {\n  border-color: rgba(99, 102, 241, 0.28);\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(238, 242, 255, 0.86) 100%);\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.92);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"][aria-selected=\"true\"]::before {\n  opacity: 1;\n  transform: translateY(-50%) scaleY(1);\n  box-shadow:\n    0 0 10px rgba(96, 165, 250, 0.90),\n    0 0 4px rgba(147, 197, 253, 0.95);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"][aria-selected=\"true\"]::after {\n  opacity: 0.85;\n  transform: translateY(-50%) scale(1);\n}\n\n/* 对话进行中态（1:1 复刻图 3 全光谱棱镜彩虹流光灯柱 + 呼吸光晕） */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:has([data-state=\"ongoing\"]) {\n  border-color: rgba(129, 140, 248, 0.24);\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.075) 0%, rgba(255, 255, 255, 0.035) 100%);\n  box-shadow:\n    0 4px 18px rgba(0, 0, 0, 0.38),\n    inset 0 1px 0 rgba(255, 255, 255, 0.11);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:has([data-state=\"ongoing\"])::before {\n  opacity: 1;\n  width: 3.5px;\n  transform: translateY(-50%) scaleY(1);\n  background: linear-gradient(\n    180deg,\n    #fbbf24 0%,\n    #f97316 18%,\n    #ec4899 38%,\n    #a855f7 56%,\n    #3b82f6 76%,\n    #38bdf8 92%,\n    #fbbf24 100%\n  );\n  background-size: 100% 220%;\n  box-shadow:\n    0 0 12px rgba(96, 165, 250, 0.85),\n    0 0 7px rgba(236, 72, 153, 0.55);\n  animation: op-prism-bar-flow 2.2s linear infinite;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:has([data-state=\"ongoing\"])::after {\n  width: 118px;\n  background: radial-gradient(\n    ellipse at 18% 50%,\n    rgba(96, 165, 250, 0.34) 0%,\n    rgba(168, 85, 247, 0.18) 38%,\n    rgba(249, 115, 22, 0.08) 60%,\n    transparent 78%\n  );\n  animation: op-running-aura-pulse 2.6s ease-in-out infinite;\n}\n\n/* 运行中行用全光谱灯柱替代原生小灰转圈，视觉与原版图 3 一致清爽 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:has([data-state=\"ongoing\"]) [data-state=\"ongoing\"] {\n  opacity: 0;\n  width: 0;\n  overflow: hidden;\n}\n\n/* 等待审批/提问态：琥珀色呼吸灯柱 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]:has([data-state=\"warning\"])::before {\n  opacity: 1;\n  transform: translateY(-50%) scaleY(1);\n  background: linear-gradient(180deg, #fde68a 0%, #fbbf24 52%, #f59e0b 100%);\n  box-shadow: 0 0 10px rgba(251, 191, 36, 0.85);\n  animation: op-warning-bar-pulse 1.8s ease-in-out infinite;\n}\n\n/* 窗口失焦 0fps 休眠保护 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-win-blur=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]::before,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-win-blur=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"]::after {\n  animation-play-state: paused !important;\n}\n\n/* 3. 悬浮岛式输入框（Composer Card）：实体黑曜深面 + 顶部高光切面（不透背景点阵） */\nbody[data-dsh-obsidian-prism=\"1\"] [data-composer-card] {\n  position: relative;\n  background-color: #13151c;\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.032), rgba(255, 255, 255, 0) 42%);\n  border: 1px solid var(--op-border-default);\n  border-radius: var(--op-radius-composer);\n  box-shadow:\n    var(--op-shadow-surface),\n    inset 0 1px 0 var(--op-glass-sheen);\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  transition: border-color 180ms ease, box-shadow 180ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"][data-op-palette=\"warm\"] [data-composer-card] {\n  background-color: #1e1b18;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-composer-card] {\n  background-color: #ffffff;\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(248, 250, 252, 0.4));\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-composer-card]:focus-within {\n  border-color: var(--op-accent-border);\n  box-shadow:\n    var(--op-shadow-surface),\n    0 0 0 1px var(--op-accent-soft),\n    inset 0 1px 0 var(--op-glass-sheen);\n}\n\n/* 输入框下方统计底栏（轮次/速度/Token/上下文百分比）：在暗色底部极光上使用清亮柔白色与轻投影确保高可读性 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-composer-dock],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-composer-dock] button,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-composer-dock] span,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-op-ctx-enhanced=\"1\"] {\n  color: rgba(241, 245, 249, 0.88) !important;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-composer-dock] button:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-op-ctx-enhanced=\"1\"]:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"] [data-op-ctx-enhanced=\"1\"][data-op-ctx-active=\"1\"] {\n  color: #ffffff !important;\n}\n\n/* 3.5 排队消息与待办计划 Dock 卡片：1:1 复刻原版独立双浮岛黑曜毛玻璃 + 呼吸间距 + 柔滑行交互 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] {\n  width: calc(100% - 2 * var(--dsh-composer-side-clearance, 16px)) !important;\n  max-width: var(--dsh-composer-card-max-width, 100%) !important;\n  margin: 0 auto 8px !important;\n  padding: 0 !important;\n  box-sizing: border-box;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] > div {\n  position: relative;\n  overflow: visible !important;\n  padding: 6px 8px !important;\n  border-radius: var(--op-radius-composer, 18px) !important;\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.12)) !important;\n  background-color: #12141b !important;\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.032), transparent 42%) !important;\n  box-shadow:\n    var(--op-shadow-surface, 0 14px 36px rgba(0, 0, 0, 0.45)),\n    inset 0 1px 0 var(--op-glass-sheen, rgba(255, 255, 255, 0.08)) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  transition: border-color 180ms ease, box-shadow 180ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-queue-dock] > div,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-testid=\"todo-panel\"] {\n  background-color: #ffffff !important;\n}\n\n/* 隐藏宿主原本拼接用的方底伪元素，改由外框自身渲染完整圆角毛玻璃 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] > div::before,\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] > div::after {\n  display: none !important;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] > div > button {\n  height: 32px;\n  padding: 2px 8px;\n  border-radius: 10px;\n  transition: background-color 150ms ease, color 150ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] > div > button:hover {\n  background: rgba(255, 255, 255, 0.055);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-queue-dock] > div > button:hover {\n  background: rgba(15, 23, 42, 0.055);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] ul {\n  max-height: 220px;\n  overflow-x: hidden;\n  padding: 2px 0;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] ul:not([hidden]) {\n  animation: op-tip-in 170ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] li {\n  border-radius: 10px;\n  padding: 4px 6px 4px 10px;\n  box-shadow: none !important;\n  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] li:hover {\n  background: rgba(255, 255, 255, 0.06);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-queue-dock] li:hover {\n  background: rgba(15, 23, 42, 0.05);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] li button {\n  opacity: 0.62;\n  transition: opacity 140ms ease, background-color 140ms ease, color 140ms ease, scale 110ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] li:hover button,\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] li button:focus-visible {\n  opacity: 1;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock] li button:active:not(:disabled) {\n  scale: 0.92;\n}\n\n/* 待办计划 TodoPanel 同源黑曜浮岛材质与等宽对齐 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-testid=\"todo-panel\"] {\n  position: relative;\n  overflow: visible !important;\n  width: calc(100% - 2 * var(--dsh-composer-side-clearance, 16px)) !important;\n  max-width: var(--dsh-composer-card-max-width, 100%) !important;\n  margin: 0 auto 6px !important;\n  border-radius: var(--op-radius-composer, 18px) !important;\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.12)) !important;\n  background-color: #12141b !important;\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.032), transparent 42%) !important;\n  box-shadow:\n    var(--op-shadow-surface, 0 14px 36px rgba(0, 0, 0, 0.45)),\n    inset 0 1px 0 var(--op-glass-sheen, rgba(255, 255, 255, 0.08)) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\n/* 4. 无边框简洁消息流（Codex Flow）与思考区 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-chat-flow] {\n  contain: layout style;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-chat-flow-kind=\"user\"] {\n  border-radius: var(--op-radius-lg);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-variant=\"think\"] {\n  border-left: 2px solid var(--op-accent-border);\n  padding-left: 12px;\n  border-radius: 0 var(--op-radius-sm) var(--op-radius-sm) 0;\n  background: linear-gradient(90deg, var(--op-accent-soft), transparent 72%);\n  transition: border-color 180ms ease, background 180ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-variant=\"think\"][data-state=\"running\"] {\n  border-left-color: var(--op-accent);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-step-process] {\n  border: 1px solid var(--op-border-subtle);\n  background: var(--op-bg-pill);\n  border-radius: var(--op-radius-md);\n}\n\n/* 5. 代码块吸顶标题栏 + 静谧绿轨 Diff */\nbody[data-dsh-obsidian-prism=\"1\"] [data-code-block-banner] {\n  position: sticky;\n  top: 0;\n  z-index: 4;\n  background: var(--op-bg-code-banner);\n  border-bottom: 1px solid var(--op-border-subtle);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-code-block-content] {\n  background: var(--op-bg-code);\n  border-bottom-left-radius: var(--op-radius-md);\n  border-bottom-right-radius: var(--op-radius-md);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-review-view] {\n  border: 1px solid var(--op-border-subtle);\n  border-radius: var(--op-radius-md);\n  background: var(--op-bg-code);\n  overflow: hidden;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-diff-line=\"added\"],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-diff-line=\"add\"] {\n  background: var(--op-diff-add-bg);\n  box-shadow: inset 2px 0 0 var(--op-diff-add-rail);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-diff-line=\"deleted\"],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-codex-flow=\"1\"] [data-diff-line=\"remove\"] {\n  background: var(--op-diff-del-bg);\n  box-shadow: inset 2px 0 0 var(--op-diff-del-rail);\n}\n\n/* 6. 审批与提问卡：棱镜玻璃高亮框 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-approval-key],\nbody[data-dsh-obsidian-prism=\"1\"] [data-question-key] {\n  background: var(--op-bg-card);\n  border: 1px solid var(--op-accent-border);\n  border-radius: var(--op-radius-lg);\n  box-shadow: var(--op-shadow-surface), inset 0 1px 0 var(--op-glass-sheen);\n  backdrop-filter: blur(var(--op-glass-blur));\n  -webkit-backdrop-filter: blur(var(--op-glass-blur));\n}\n\n/* 7. 弹出菜单与 Portal 浮层玻璃质感 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"menu\"],\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"dialog\"] {\n  border-color: var(--op-border-default);\n  box-shadow: var(--op-shadow-popover), inset 0 1px 0 var(--op-glass-sheen);\n  backdrop-filter: blur(var(--op-glass-blur)) saturate(1.2);\n  -webkit-backdrop-filter: blur(var(--op-glass-blur)) saturate(1.2);\n}\n\n/* 8. 隐藏旧三套余额插件零散挂件（用户停用旧插件前的平滑过渡防重复层） */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-telemetry-pill=\"1\"] #kimi-cn-meter,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-telemetry-pill=\"1\"] #kimi-cn-panel,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-telemetry-pill=\"1\"] #dsh-aliyun-balance-root,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-telemetry-pill=\"1\"] .usg_layer:has([data-usage-stats-badge]) {\n  display: none !important;\n}\n\n/* 9. 流式输出柔和淡入（轻量 CSS 动画，尊重 prefers-reduced-motion） */\n@keyframes op-stream-fade-in {\n  from { opacity: 0.42; transform: translateY(2px); }\n  to { opacity: 1; transform: none; }\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-stream-fade=\"1\"] [data-chat-flow-kind=\"assistant-step\"] [data-streaming] > p:last-child,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-stream-fade=\"1\"] [data-chat-flow-kind=\"assistant-step\"] [data-streaming] > li:last-child {\n  animation: op-stream-fade-in 200ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* 10. 降帧/无障碍偏好保护 */\n@media (prefers-reduced-motion: reduce) {\n  body[data-dsh-obsidian-prism=\"1\"] [data-composer-card],\n  body[data-dsh-obsidian-prism=\"1\"] [role=\"treeitem\"][data-row-key^=\"session:\"],\n  body[data-dsh-obsidian-prism=\"1\"] [data-variant=\"think\"] {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-perf=\"performance\"] [data-composer-card],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-perf=\"performance\"] [role=\"menu\"] {\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n\n\n/* ============================================================================\n * Obsidian Prism 底部光学遥测栏 & 实体玻璃试管（Vial）悬停淡入淡出浮层\n * 1:1 复刻原版黑曜棱镜双栏实体试管美学 + 融合 DeepSeek / 阿里云 / Kimi 三源余额\n * ============================================================================ */\n\n/* 底部紧凑光学遥测栏：默认嵌入式融入左侧栏底部成为一整行，无侧栏时自动回退悬浮胶囊 */\n#op-telemetry-capsule {\n  position: fixed;\n  left: 12px;\n  bottom: 66px;\n  z-index: 1200;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 32px;\n  padding: 0 10px 0 11px;\n  border-radius: 999px;\n  border: 1px solid rgba(255, 255, 255, 0.11);\n  background: rgba(14, 15, 20, 0.90);\n  color: var(--op-text-secondary, #cbd5e1);\n  font-family: inherit;\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n  line-height: 1;\n  cursor: pointer;\n  box-shadow:\n    0 8px 24px rgba(0, 0, 0, 0.44),\n    inset 0 1px 0 rgba(255, 255, 255, 0.06);\n  backdrop-filter: blur(18px) saturate(1.25);\n  -webkit-backdrop-filter: blur(18px) saturate(1.25);\n  transition:\n    border-color 180ms ease,\n    box-shadow 180ms ease,\n    background-color 180ms ease,\n    transform 160ms ease;\n}\n\n/* 融入左侧边栏底部的原生通栏整行样式（紧贴在账号行正上方，严丝合缝） */\n#op-telemetry-capsule[data-op-docked=\"sidebar\"] {\n  position: relative;\n  left: auto;\n  bottom: auto;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  box-sizing: border-box;\n  height: 36px;\n  gap: 8px;\n  margin: 2px 0 4px;\n  padding: 0 10px;\n  border-radius: 10px;\n  border: 1px solid transparent;\n  background: transparent;\n  box-shadow: none;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  color: var(--op-text-secondary, #cbd5e1);\n}\n\n#op-telemetry-capsule[data-op-docked=\"sidebar\"]:hover,\n#op-telemetry-capsule[data-op-docked=\"sidebar\"][aria-expanded=\"true\"] {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.08);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-telemetry-capsule[data-op-docked=\"sidebar\"]:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-telemetry-capsule[data-op-docked=\"sidebar\"][aria-expanded=\"true\"] {\n  background: rgba(15, 23, 42, 0.055);\n  border-color: rgba(15, 23, 42, 0.08);\n  box-shadow: none;\n}\n\n/* 侧栏折叠为窄图标轨时，自动收拢为 36x36 紧凑发光圆点按钮 */\n#op-telemetry-capsule[data-op-docked=\"sidebar\"][data-op-collapsed=\"1\"] {\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  justify-content: center;\n}\n\n#op-telemetry-capsule[data-op-docked=\"sidebar\"][data-op-collapsed=\"1\"] .op-bar-src,\n#op-telemetry-capsule[data-op-docked=\"sidebar\"][data-op-collapsed=\"1\"] .op-bar-money,\n#op-telemetry-capsule[data-op-docked=\"sidebar\"][data-op-collapsed=\"1\"] .op-bar-tokens {\n  display: none;\n}\n\n.op-bar-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.op-bar-src {\n  font-size: 13.5px;\n  font-weight: 500;\n  color: var(--op-text-secondary, #cbd5e1);\n  white-space: nowrap;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-telemetry-capsule:not([data-op-docked=\"sidebar\"]) {\n  background: rgba(255, 255, 255, 0.90);\n  border-color: rgba(15, 23, 42, 0.12);\n  color: #334155;\n  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.10);\n}\n\n#op-telemetry-capsule:not([data-op-docked=\"sidebar\"]):hover,\n#op-telemetry-capsule:not([data-op-docked=\"sidebar\"])[aria-expanded=\"true\"] {\n  border-color: rgba(96, 165, 250, 0.42);\n  box-shadow:\n    0 10px 28px rgba(0, 0, 0, 0.50),\n    0 0 16px rgba(56, 189, 248, 0.22);\n}\n\n.op-bar-orb {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #38bdf8, #818cf8);\n  box-shadow: 0 0 8px rgba(56, 189, 248, 0.72);\n  flex-shrink: 0;\n}\n\n#op-telemetry-capsule[data-active-source=\"aliyun\"] .op-bar-orb {\n  background: linear-gradient(135deg, #fbbf24, #f59e0b);\n  box-shadow: 0 0 8px rgba(245, 158, 11, 0.72);\n}\n\n#op-telemetry-capsule[data-active-source=\"kimi\"] .op-bar-orb {\n  background: linear-gradient(135deg, #34d399, #06b6d4);\n  box-shadow: 0 0 8px rgba(52, 211, 153, 0.72);\n}\n\n.op-bal-row.is-current {\n  background: rgba(96, 165, 250, 0.11);\n  border-color: rgba(96, 165, 250, 0.24);\n}\n\n.op-bal-row.is-current .op-bal-name {\n  color: var(--op-text-primary, #ffffff);\n  font-weight: 600;\n}\n\n.op-bar-money {\n  font-weight: 600;\n  font-size: 14px;\n  color: var(--op-status-success, #34d399);\n  white-space: nowrap;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bar-money {\n  color: #059669;\n}\n\n.op-bar-dot {\n  color: rgba(148, 163, 184, 0.45);\n}\n\n.op-bar-tokens {\n  font-size: 13px;\n  color: var(--op-text-muted, #94a3b8);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n\n.op-bar-ctx-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 7px;\n  margin-left: 2px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--op-text-primary, #f1f5f9);\n  font-weight: 600;\n  font-size: 11.5px;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bar-ctx-pill {\n  background: rgba(15, 23, 42, 0.06);\n  color: #0f172a;\n}\n\n.op-bar-ring {\n  width: 14px;\n  height: 14px;\n  display: inline-flex;\n}\n\n/* 输入框下方三个原生统计交互按钮（活动节奏 / 会话用量 / 上下文%）统一黑曜悬停增强 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-op-ctx-enhanced=\"1\"] {\n  border-radius: 999px !important;\n  padding: 2px 9px;\n  border: 1px solid transparent;\n  transition:\n    background-color 170ms ease,\n    border-color 170ms ease,\n    box-shadow 170ms ease,\n    color 170ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-op-ctx-enhanced=\"1\"]:hover,\nbody[data-dsh-obsidian-prism=\"1\"] [data-op-ctx-enhanced=\"1\"][data-op-ctx-active=\"1\"] {\n  background: rgba(56, 189, 248, 0.12) !important;\n  border-color: rgba(96, 165, 250, 0.30) !important;\n  color: var(--op-text-primary, #f1f5f9) !important;\n  box-shadow: 0 0 14px rgba(56, 189, 248, 0.22);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-op-ctx-enhanced=\"1\"]:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-op-ctx-enhanced=\"1\"][data-op-ctx-active=\"1\"] {\n  background: rgba(37, 99, 235, 0.10) !important;\n  border-color: rgba(37, 99, 235, 0.28) !important;\n  color: #0f172a !important;\n  box-shadow: 0 0 12px rgba(37, 99, 235, 0.16);\n}\n\n/* ============================================================================\n * 左下角三源余额悬停浮层（#op-telemetry-popover）与\n * 输入框下方上下文实体试管浮层（#op-context-vial-popover）统一丝滑淡入淡出\n * ============================================================================ */\n#op-telemetry-popover,\n#op-context-vial-popover {\n  position: fixed;\n  z-index: 1215;\n  max-width: calc(100vw - 24px);\n  max-height: calc(100vh - 80px);\n  overflow-y: auto;\n  border-radius: 18px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  background: rgba(13, 15, 20, 0.96);\n  color: var(--op-text-primary, #f1f5f9);\n  font-variant-numeric: tabular-nums;\n  box-shadow:\n    0 24px 64px rgba(0, 0, 0, 0.72),\n    inset 0 1px 0 rgba(255, 255, 255, 0.07);\n  backdrop-filter: blur(22px) saturate(1.3);\n  -webkit-backdrop-filter: blur(22px) saturate(1.3);\n\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transform: translateY(8px) scale(0.985);\n  transition:\n    opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 220ms cubic-bezier(0.22, 1, 0.36, 1),\n    visibility 0ms linear 210ms;\n}\n\n#op-telemetry-popover {\n  left: 12px;\n  bottom: 106px;\n  width: 348px;\n  transform-origin: left bottom;\n}\n\n#op-context-vial-popover {\n  width: 468px;\n  transform-origin: center bottom;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-telemetry-popover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-context-vial-popover {\n  background: rgba(248, 250, 255, 0.97);\n  border-color: rgba(15, 23, 42, 0.12);\n  color: #0f172a;\n  box-shadow: 0 22px 54px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n\n#op-telemetry-popover[data-open=\"1\"],\n#op-context-vial-popover[data-open=\"1\"] {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transform: translateY(0) scale(1);\n  transition:\n    opacity 210ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 230ms cubic-bezier(0.22, 1, 0.36, 1),\n    visibility 0ms linear 0ms;\n}\n\n.op-bal-card {\n  padding: 15px 16px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\n.op-bal-big-total {\n  font-size: 24px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--op-text-primary, #f1f5f9);\n  margin: -2px 0 2px;\n}\n\n.op-bal-rows {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.op-ctx-activity-val {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-vial-layout {\n  display: grid;\n  grid-template-columns: 128px 1fr;\n  min-height: 320px;\n}\n\n/* 左栏：实体玻璃试管舱 */\n.op-vial-chamber {\n  padding: 15px 10px 14px;\n  border-right: 1px solid rgba(255, 255, 255, 0.07);\n  background: linear-gradient(180deg, rgba(16, 19, 27, 0.55) 0%, rgba(10, 12, 18, 0.72) 100%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-vial-chamber {\n  border-right-color: rgba(15, 23, 42, 0.08);\n  background: linear-gradient(180deg, rgba(226, 232, 240, 0.45), rgba(241, 245, 249, 0.65));\n}\n\n.op-vial-cap-row {\n  width: 100%;\n  padding: 0 4px;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  margin-bottom: 10px;\n}\n\n.op-vial-cap-label {\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.06em;\n  color: var(--op-text-muted, #94a3b8);\n}\n\n.op-vial-cap-pct {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-vial-stage {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: auto 0;\n}\n\n.op-vial-canvas {\n  width: 104px;\n  height: 208px;\n  display: block;\n  cursor: pointer;\n  user-select: none;\n  touch-action: none;\n}\n\n.op-vial-poke-hint {\n  margin-top: 6px;\n  line-height: 1.35;\n  font-size: 10px;\n  color: var(--op-text-muted, #94a3b8);\n  opacity: 0.72;\n  letter-spacing: 0.02em;\n}\n\n.op-vm-badge[data-critical=\"1\"] {\n  border-color: rgba(251, 191, 36, 0.42);\n  background: rgba(245, 158, 11, 0.14);\n  color: #fde047;\n}\n\n.op-vm-badge[data-critical=\"1\"] .op-vm-badge-dot {\n  background: #f59e0b;\n  box-shadow: 0 0 8px #f59e0b;\n}\n\n.op-ctx-legend-item {\n  cursor: pointer;\n  padding: 1px 4px;\n  margin: -1px -4px;\n  border-radius: 5px;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n\n.op-ctx-legend-item:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-ctx-stream-tag {\n  color: #38bdf8;\n  font-weight: 600;\n}\n\n/* 右栏：上下文统计 + 缓存卡片 + 三源余额条 */\n.op-vial-main {\n  padding: 15px 16px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n\n.op-vm-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.op-vm-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-vm-tools {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.op-vm-icon-btn {\n  width: 24px;\n  height: 24px;\n  border-radius: 7px;\n  border: 1px solid rgba(255, 255, 255, 0.10);\n  background: rgba(255, 255, 255, 0.04);\n  color: var(--op-text-muted, #94a3b8);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n\n.op-vm-icon-btn:hover {\n  background: rgba(255, 255, 255, 0.10);\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-vm-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 24px;\n  padding: 0 9px;\n  border-radius: 999px;\n  border: 1px solid rgba(56, 189, 248, 0.28);\n  background: rgba(56, 189, 248, 0.10);\n  color: #7dd3fc;\n  font-size: 11px;\n  font-weight: 600;\n}\n\n.op-vm-badge-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #38bdf8;\n  box-shadow: 0 0 8px #38bdf8;\n}\n\n.op-ctx-hero {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.op-ctx-pct-big {\n  font-size: 23px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-ctx-sub {\n  font-size: 11.5px;\n  color: var(--op-text-muted, #94a3b8);\n  margin-left: 6px;\n}\n\n.op-ctx-ratio {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--op-text-secondary, #cbd5e1);\n}\n\n.op-ctx-model {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--op-text-secondary, #cbd5e1);\n}\n\n.op-ctx-model-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #3b82f6;\n}\n\n.op-ctx-bar {\n  height: 6px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.08);\n  overflow: hidden;\n  display: flex;\n  gap: 2px;\n}\n\n.op-ctx-seg-sys { background: #2563eb; border-radius: 999px; }\n.op-ctx-seg-msg { background: #3b82f6; border-radius: 999px; }\n.op-ctx-seg-tool { background: #67e8f9; border-radius: 999px; }\n\n.op-ctx-legend {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  color: var(--op-text-muted, #94a3b8);\n}\n\n.op-ctx-legend span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.op-ctx-legend i {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n/* 缓存命中率与今日 Token 卡片 */\n.op-cache-card {\n  padding: 10px 12px;\n  border-radius: 11px;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  background: rgba(255, 255, 255, 0.03);\n}\n\n.op-cache-label {\n  font-size: 11px;\n  color: var(--op-text-muted, #94a3b8);\n  margin-bottom: 4px;\n  display: flex;\n  justify-content: space-between;\n}\n\n.op-cache-val {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-cache-avg {\n  margin-left: 8px;\n  font-size: 11.5px;\n  font-weight: 400;\n  color: var(--op-text-muted, #94a3b8);\n}\n\n/* 三源余额进度区 */\n.op-bal-sec {\n  padding-top: 10px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.op-bal-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.op-bal-title-wrap {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.op-bal-pill {\n  font-size: 10.5px;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 999px;\n  border: 1px solid rgba(52, 211, 153, 0.35);\n  background: rgba(16, 185, 129, 0.14);\n  color: #34d399;\n}\n\n.op-bal-pill.is-warn {\n  border-color: rgba(251, 191, 36, 0.35);\n  background: rgba(245, 158, 11, 0.14);\n  color: #fbbf24;\n}\n\n.op-bal-total {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--op-status-success, #34d399);\n}\n\n.op-bal-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 7px 10px;\n  border-radius: 9px;\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  background: rgba(255, 255, 255, 0.028);\n  font-size: 12.5px;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n\n.op-bal-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n}\n\n.op-bal-src-dot {\n  flex: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #60a5fa;\n  box-shadow: 0 0 6px rgba(96, 165, 250, 0.65);\n}\n\n.op-bal-row[data-source=\"aliyun\"] .op-bal-src-dot {\n  background: #fbbf24;\n  box-shadow: 0 0 6px rgba(251, 191, 36, 0.65);\n}\n\n.op-bal-row[data-source=\"kimi\"] .op-bal-src-dot {\n  background: #34d399;\n  box-shadow: 0 0 6px rgba(52, 211, 153, 0.65);\n}\n\n.op-bal-name {\n  color: var(--op-text-secondary, #cbd5e1);\n  font-weight: 500;\n}\n\n.op-bal-cur-tag {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 1px 5px;\n  border-radius: 999px;\n  background: rgba(96, 165, 250, 0.16);\n  color: #93c5fd;\n  line-height: 1.3;\n}\n\n.op-bal-num {\n  display: inline-flex;\n  align-items: baseline;\n  justify-content: flex-end;\n  gap: 7px;\n  text-align: right;\n  font-weight: 600;\n  color: var(--op-text-primary, #f1f5f9);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-bal-num.is-muted {\n  font-weight: 500;\n  color: var(--op-text-muted, #94a3b8);\n}\n\n.op-bal-num.is-warn,\n.op-bal-val.is-warn {\n  color: #fbbf24;\n}\n\n.op-bal-val {\n  font-family: \"Anthropic Sans Web Text\", \"Segoe UI\", -apple-system, BlinkMacSystemFont, sans-serif;\n  font-size: 13.5px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n}\n\n.op-bal-sub {\n  font-size: 10.5px;\n  font-weight: 400;\n  color: var(--op-text-muted, #94a3b8);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-row {\n  background: rgba(15, 23, 42, 0.03);\n  border-color: rgba(15, 23, 42, 0.07);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-row.is-current {\n  background: rgba(37, 99, 235, 0.08);\n  border-color: rgba(37, 99, 235, 0.22);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-cur-tag {\n  background: rgba(37, 99, 235, 0.12);\n  color: #1d4ed8;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-vm-icon-btn {\n  border-color: rgba(15, 23, 42, 0.12);\n  background: rgba(15, 23, 42, 0.04);\n  color: var(--op-text-secondary, #475569);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-vm-icon-btn:hover {\n  background: rgba(15, 23, 42, 0.09);\n  color: var(--op-text-primary, #0f172a);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-vm-badge {\n  border-color: rgba(2, 132, 199, 0.28);\n  background: rgba(2, 132, 199, 0.10);\n  color: #0369a1;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-vm-badge[data-critical=\"1\"] {\n  border-color: rgba(217, 119, 6, 0.34);\n  background: rgba(245, 158, 11, 0.12);\n  color: #b45309;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-ctx-bar {\n  background: rgba(15, 23, 42, 0.09);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-ctx-legend-item:hover {\n  background: rgba(15, 23, 42, 0.06);\n  color: var(--op-text-primary, #0f172a);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-cache-card {\n  border-color: rgba(15, 23, 42, 0.09);\n  background: rgba(15, 23, 42, 0.03);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-sec {\n  border-top-color: rgba(15, 23, 42, 0.09);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-pill {\n  border-color: rgba(5, 150, 105, 0.30);\n  background: rgba(16, 185, 129, 0.10);\n  color: #047857;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-pill.is-warn,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-num.is-warn,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-val.is-warn {\n  color: #b45309;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-bal-total {\n  color: #059669;\n}\n\n.op-vm-foot {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10.5px;\n  color: var(--op-text-placeholder, #64748b);\n  padding-top: 4px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #op-telemetry-popover,\n  .op-glass-liquid {\n    transition: none !important;\n  }\n}\n\n\n/* ============================================================================\n * Obsidian Prism 首页 Studio 统计仪表盘（Home Studio Panel）样式\n * 1:1 复刻原版黑曜棱镜统计卡片比例、材质、蓝紫热力图、堆叠趋势图与双栏展开模式\n * ============================================================================ */\n\n/* 首页 Studio 整体排版（1:1 复刻原版 AGY 首页 + 全窗口高度自适应）：\n * 上方左对齐标题 + 左对齐统计卡片，中间弹性呼吸留白，工作区栏与输入框稳稳沉底；\n * 窗口变矮时先自动紧凑瘦身，极端矮窗下统计卡片内部纵滚，确保输入框永远完整留在可视区内。 */\n[data-op-hero-studio-root=\"1\"] [data-conversation-scroll] {\n  justify-content: flex-start !important;\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n}\n\n[data-op-hero-studio-root=\"1\"] [data-composer-seat] {\n  flex: 1 1 0% !important;\n  min-height: 0 !important;\n  height: 100% !important;\n}\n\n[data-op-hero-studio-root=\"1\"] [data-composer-seat] > * {\n  display: flex !important;\n  flex-direction: column !important;\n  flex: 1 1 0% !important;\n  min-height: 0 !important;\n  height: 100% !important;\n  width: 100% !important;\n}\n\n[data-op-hero-studio=\"1\"] {\n  flex: 1 1 0% !important;\n  min-height: 0 !important;\n  height: 100% !important;\n  padding-top: clamp(14px, 4.2vh, 52px) !important;\n  padding-bottom: clamp(10px, 2.2vh, 24px) !important;\n  box-sizing: border-box !important;\n}\n\n[data-op-hero-headline=\"1\"] {\n  flex: 0 0 auto !important;\n  height: auto !important;\n  justify-content: flex-start !important;\n  padding: 0 var(--dsh-composer-side-clearance, 16px) !important;\n  margin-bottom: clamp(6px, 1.2vh, 12px) !important;\n}\n\n[data-op-hero-headline=\"1\"] > *,\n[data-op-hero-headline=\"1\"] > * > *,\n[data-op-hero-headline=\"1\"] > * > * > * {\n  justify-content: flex-start !important;\n  max-width: 100% !important;\n}\n\n/* 工作区行 + 输入框通过 margin-top: auto 稳稳沉底且永不被压缩出屏 */\n[data-op-hero-dock-bottom=\"1\"] {\n  flex: 0 0 auto !important;\n  margin-top: auto !important;\n  padding-top: clamp(8px, 1.8vh, 22px) !important;\n}\n\n[data-op-hero-studio=\"1\"] > :has([data-composer-card]) {\n  flex: 0 0 auto !important;\n}\n\n#op-home-studio-seat {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  padding: 0 var(--dsh-composer-side-clearance, 16px);\n  margin: 0 0 clamp(6px, 1.4vh, 14px);\n  box-sizing: border-box;\n  flex: 0 1 auto;\n  min-height: 0;\n}\n\n#op-home-studio-seat[data-expanded=\"1\"] {\n  align-items: stretch;\n}\n\n#op-home-studio-panel {\n  position: relative;\n  isolation: isolate;\n  z-index: 2;\n  display: flex;\n  flex-direction: column;\n  max-height: 100%;\n  min-height: 0;\n  box-sizing: border-box;\n  width: min(528px, 100%);\n  margin-right: auto;\n  border-radius: 14px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  /* 1:1 复刻原版不透明实体黑曜面板：靠顶光切面与内高光呈现高级质感 */\n  background-color: #11131a;\n  background-image:\n    radial-gradient(108% 54px at 50% 0%, rgba(168, 200, 255, 0.065), transparent 74%),\n    linear-gradient(180deg, rgba(255, 255, 255, 0.036), rgba(255, 255, 255, 0) 38%);\n  box-shadow:\n    inset 0 1px 0 rgba(235, 243, 255, 0.14),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.025),\n    0 22px 48px -14px rgba(0, 0, 0, 0.78),\n    0 2px 10px -2px rgba(0, 0, 0, 0.45);\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  color: var(--op-text-1, #f3f5f9);\n  user-select: none;\n  overflow: visible;\n  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"dark\"][data-op-palette=\"warm\"] #op-home-studio-panel {\n  background-color: #1c1917;\n  background-image:\n    radial-gradient(108% 54px at 50% 0%, rgba(246, 189, 96, 0.06), transparent 74%),\n    linear-gradient(180deg, rgba(255, 244, 228, 0.03), transparent 38%);\n}\n\n#op-home-studio-panel[data-expanded=\"1\"] {\n  width: 100%;\n}\n\n.op-hs-body {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-height: 0;\n  gap: 12px;\n  padding: 13px 14px 14px;\n  border-radius: inherit;\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(255, 255, 255, 0.14) transparent;\n  box-sizing: border-box;\n}\n\n/* 高度自适应：中小窗口（≤860px）自动温和紧凑，确保统计面板+小鲸鱼+输入框完整同屏不裁切 */\n@media (max-height: 860px) {\n  [data-op-hero-studio=\"1\"] {\n    padding-top: clamp(10px, 2.2vh, 24px) !important;\n    padding-bottom: 12px !important;\n  }\n\n  [data-op-hero-dock-bottom=\"1\"] {\n    padding-top: 8px !important;\n  }\n\n  #op-home-studio-panel:not([data-expanded=\"1\"]) {\n    width: min(492px, 100%);\n  }\n\n  .op-hs-body {\n    gap: 8px;\n    padding: 10px 12px 11px;\n  }\n\n  .op-hs-overview {\n    gap: 8px;\n  }\n\n  .op-hs-stats {\n    gap: 6px;\n  }\n\n  .op-hs-stat {\n    padding: 6px 9px;\n    gap: 1px;\n    border-radius: 8px;\n  }\n\n  .op-hs-stat-value {\n    font-size: 14px;\n    line-height: 18px;\n  }\n\n  .op-hs-heat {\n    gap: 2px;\n  }\n\n  .op-hs-fun {\n    font-size: 11px;\n    line-height: 15px;\n  }\n}\n\n/* 较矮小窗口（≤720px）：热力图格子略扁平压缩，再省出约 50px 垂直空间 */\n@media (max-height: 720px) {\n  [data-op-hero-studio=\"1\"] {\n    padding-top: 8px !important;\n    padding-bottom: 8px !important;\n  }\n\n  [data-op-hero-headline=\"1\"] {\n    margin-bottom: 4px !important;\n  }\n\n  #op-home-studio-seat {\n    margin-bottom: 4px;\n  }\n\n  .op-hs-body {\n    gap: 6px;\n    padding: 8px 11px 9px;\n  }\n\n  .op-hs-overview {\n    gap: 6px;\n  }\n\n  .op-hs-stat {\n    padding: 5px 8px;\n  }\n\n  .op-hs-stat-sub {\n    display: none;\n  }\n\n  .op-hs-heat-cell {\n    aspect-ratio: auto;\n    height: 9px;\n  }\n}\n\n/* 顶部 Tab 与控制行 */\n.op-hs-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 10px;\n  flex-wrap: wrap;\n}\n\n.op-hs-head-left,\n.op-hs-head-right {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n\n.op-hs-tabs,\n.op-hs-pill-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.045);\n  border: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n\n.op-hs-tab,\n.op-hs-pill-btn {\n  appearance: none;\n  margin: 0;\n  padding: 2px 9px;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  background: transparent;\n  color: var(--op-text-2, rgba(226, 232, 240, 0.68));\n  font-family: inherit;\n  font-size: 11.5px;\n  line-height: 18px;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;\n}\n\n.op-hs-tab:hover:not([data-active=\"1\"]),\n.op-hs-pill-btn:hover:not([data-active=\"1\"]) {\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--op-text-1, #f3f5f9);\n}\n\n.op-hs-tab[data-active=\"1\"],\n.op-hs-pill-btn[data-active=\"1\"] {\n  background: rgba(255, 255, 255, 0.12);\n  border-color: rgba(255, 255, 255, 0.14);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12);\n  color: var(--op-text-1, #ffffff);\n  font-weight: 600;\n}\n\n.op-hs-ws-select {\n  height: 24px;\n  max-width: 148px;\n  padding: 0 20px 0 8px;\n  border-radius: 7px;\n  border: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.09));\n  background: rgba(255, 255, 255, 0.045);\n  color: var(--op-text-1, #e8edf5);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 500;\n  outline: none;\n  cursor: pointer;\n  color-scheme: dark;\n  text-overflow: ellipsis;\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n\n.op-hs-ws-select:hover {\n  border-color: var(--op-border-strong, rgba(255, 255, 255, 0.18));\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.op-hs-ws-select option {\n  background: #13161f;\n  color: #f1f5f9;\n}\n\n.op-hs-exp-btn,\n.op-hs-mini-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  height: 24px;\n  border-radius: 7px;\n  border: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.09));\n  background: rgba(255, 255, 255, 0.045);\n  color: var(--op-text-2, rgba(226, 232, 240, 0.72));\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;\n}\n\n.op-hs-exp-btn {\n  width: 24px;\n  padding: 0;\n  font-size: 12px;\n}\n\n.op-hs-mini-btn {\n  padding: 0 9px;\n}\n\n.op-hs-exp-btn:hover,\n.op-hs-mini-btn:hover {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: var(--op-border-strong, rgba(255, 255, 255, 0.18));\n  color: var(--op-text-1, #ffffff);\n}\n\n.op-hs-exp-btn[aria-expanded=\"true\"] {\n  color: var(--op-accent, #60a5fa);\n  border-color: color-mix(in srgb, var(--op-accent, #60a5fa) 42%, transparent);\n  background: color-mix(in srgb, var(--op-accent, #60a5fa) 13%, transparent);\n}\n\n/* 概览区：6 格 KPI + 热力图 + 名著换算 */\n.op-hs-overview-main {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n  min-width: 0;\n}\n\n.op-hs-stats {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 7px;\n}\n\n@media (max-width: 520px) {\n  .op-hs-stats {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n.op-hs-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  padding: 9px 11px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.032);\n  border: 1px solid rgba(255, 255, 255, 0.07);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);\n  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;\n}\n\n.op-hs-stat:hover {\n  border-color: rgba(255, 255, 255, 0.14);\n  background: rgba(255, 255, 255, 0.056);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 3px 10px -4px rgba(0, 0, 0, 0.35);\n}\n\n.op-hs-stat-label {\n  color: var(--op-text-3, rgba(203, 213, 225, 0.62));\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 15px;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.op-hs-stat-value {\n  color: var(--op-text-1, #f8fafc);\n  font-family: \"Anthropic Sans Web Text\", \"Segoe UI\", -apple-system, BlinkMacSystemFont, sans-serif;\n  font-size: 15.5px;\n  font-weight: 600;\n  line-height: 20px;\n  letter-spacing: -0.02em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-stat[data-stat=\"model\"] .op-hs-stat-value {\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 550;\n  letter-spacing: -0.01em;\n}\n\n.op-hs-stat-sub {\n  color: var(--op-text-3, rgba(148, 163, 184, 0.72));\n  font-size: 10px;\n  line-height: 13px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-stat[data-skeleton=\"1\"] .op-hs-stat-value {\n  display: block;\n  width: 48px;\n  height: 15px;\n  margin: 2px 0;\n  border-radius: 4px;\n  background: rgba(255, 255, 255, 0.08);\n  animation: op-hs-pulse 1.4s ease-in-out infinite;\n}\n\n@keyframes op-hs-pulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.42; }\n}\n\n/* 26 周 x 7 天活动热力图 */\n.op-hs-heat {\n  position: relative;\n  display: grid;\n  grid-auto-flow: column;\n  grid-template-rows: repeat(7, 1fr);\n  grid-auto-columns: 1fr;\n  gap: 3px;\n  align-content: start;\n}\n\n.op-hs-heat[data-skeleton=\"1\"] {\n  animation: op-hs-pulse 1.4s ease-in-out infinite;\n}\n\n.op-hs-heat-cell {\n  aspect-ratio: 1;\n  border-radius: 2.5px;\n  background: rgba(255, 255, 255, 0.048);\n  transition: background-color 180ms ease, transform 120ms ease;\n}\n\n.op-hs-heat-cell:hover {\n  transform: scale(1.16);\n  z-index: 2;\n}\n\n.op-hs-heat-cell[data-level=\"1\"] {\n  background: color-mix(in srgb, var(--op-accent, #60a5fa) 24%, rgba(255, 255, 255, 0.05));\n}\n\n.op-hs-heat-cell[data-level=\"2\"] {\n  background: color-mix(in srgb, var(--op-accent, #60a5fa) 44%, rgba(255, 255, 255, 0.05));\n}\n\n.op-hs-heat-cell[data-level=\"3\"] {\n  background: color-mix(in srgb, var(--op-accent, #60a5fa) 66%, rgba(255, 255, 255, 0.05));\n}\n\n.op-hs-heat-cell[data-level=\"4\"] {\n  background: color-mix(in srgb, #a78bfa 32%, var(--op-accent, #60a5fa));\n}\n\n.op-hs-heat-cell[data-level=\"5\"] {\n  background: color-mix(in srgb, #e0f2fe 36%, var(--op-accent, #60a5fa));\n  box-shadow: 0 0 6px color-mix(in srgb, var(--op-accent, #60a5fa) 45%, transparent);\n}\n\n.op-hs-heat-tip {\n  position: absolute;\n  top: 0;\n  left: 0;\n  z-index: 6;\n  pointer-events: none;\n  padding: 3px 9px;\n  border-radius: 999px;\n  border: 1px solid var(--op-border-strong, rgba(255, 255, 255, 0.16));\n  background: rgba(10, 12, 18, 0.94);\n  color: #f1f5f9;\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 16px;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);\n  opacity: 0;\n  transition: opacity 110ms ease;\n}\n\n.op-hs-heat-tip[data-shown=\"1\"] {\n  opacity: 1;\n}\n\n/* 名著换算文案 */\n.op-hs-fun {\n  appearance: none;\n  align-self: flex-start;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--op-text-2, rgba(203, 213, 225, 0.8));\n  font-family: inherit;\n  font-size: 12px;\n  line-height: 17px;\n  text-align: left;\n  cursor: pointer;\n  transition: color 140ms ease;\n}\n\n.op-hs-fun:hover {\n  color: var(--op-text-1, #ffffff);\n}\n\n/* 双栏展开布局（概览 + 三源余额侧栏） */\n.op-hs-split {\n  display: grid;\n  grid-template-columns: minmax(0, 1.56fr) minmax(0, 1fr);\n  gap: 16px;\n  align-items: stretch;\n}\n\n@media (max-width: 720px) {\n  .op-hs-split {\n    grid-template-columns: 1fr;\n  }\n}\n\n.op-hs-side {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 10px;\n  padding-left: 16px;\n  border-left: 1px solid rgba(255, 255, 255, 0.08);\n  min-width: 0;\n}\n\n@media (max-width: 720px) {\n  .op-hs-side {\n    padding-left: 0;\n    padding-top: 12px;\n    border-left: 0;\n    border-top: 1px solid rgba(255, 255, 255, 0.08);\n  }\n}\n\n.op-hs-side-head,\n.op-hs-side-foot,\n.op-hs-bal-mini-row,\n.op-hs-bal-toolbar,\n.op-hs-bal-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.op-hs-side-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--op-text-2, rgba(226, 232, 240, 0.8));\n}\n\n.op-hs-side-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  background: var(--op-accent, #60a5fa);\n  box-shadow: 0 0 8px var(--op-accent, #60a5fa);\n}\n\n.op-hs-side-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  flex: 1 1 auto;\n}\n\n.op-hs-bal-mini {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 8px 10px;\n  border-radius: 9px;\n  background: rgba(255, 255, 255, 0.032);\n  border: 1px solid rgba(255, 255, 255, 0.07);\n}\n\n.op-hs-bal-mini-name {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--op-text-1, #f1f5f9);\n}\n\n.op-hs-bal-mini-amt {\n  font-family: \"Anthropic Sans Web Text\", \"Segoe UI\", -apple-system, BlinkMacSystemFont, sans-serif;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #34d399;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-bal-mini-sub {\n  font-size: 10px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.72));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.op-hs-side-foot {\n  padding-top: 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n}\n\n.op-hs-side-sum {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--op-text-2, rgba(226, 232, 240, 0.8));\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-inspect-btn {\n  appearance: none;\n  border: 0;\n  padding: 2px 6px;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--op-accent, #60a5fa);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 500;\n  cursor: pointer;\n}\n\n.op-hs-inspect-btn:hover {\n  background: color-mix(in srgb, var(--op-accent, #60a5fa) 14%, transparent);\n}\n\n/* 三源余额 Tab */\n.op-hs-balances {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.op-hs-bal-summary {\n  font-size: 11.5px;\n  color: var(--op-text-2, rgba(203, 213, 225, 0.8));\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-bal-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n}\n\n@media (max-width: 540px) {\n  .op-hs-bal-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n.op-hs-bal-card {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  padding: 11px 12px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.035);\n  border: 1px solid rgba(255, 255, 255, 0.075);\n  transition: border-color 150ms ease, background-color 150ms ease;\n}\n\n.op-hs-bal-card:hover {\n  border-color: rgba(255, 255, 255, 0.16);\n  background: rgba(255, 255, 255, 0.055);\n}\n\n.op-hs-bal-name {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--op-text-1, #f8fafc);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.op-hs-bal-badge {\n  flex: none;\n  padding: 1.5px 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1.35;\n  white-space: nowrap;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.op-hs-bal-badge[data-kind=\"ok\"] {\n  color: #34d399;\n  border-color: rgba(52, 211, 153, 0.3);\n  background: rgba(52, 211, 153, 0.1);\n}\n\n.op-hs-bal-badge[data-kind=\"warn\"] {\n  color: #fbbf24;\n  border-color: rgba(251, 191, 36, 0.32);\n  background: rgba(251, 191, 36, 0.1);\n}\n\n.op-hs-bal-badge[data-kind=\"err\"] {\n  color: #f87171;\n  border-color: rgba(248, 113, 113, 0.34);\n  background: rgba(248, 113, 113, 0.1);\n}\n\n.op-hs-bal-badge[data-kind=\"muted\"] {\n  color: var(--op-text-3, rgba(148, 163, 184, 0.8));\n}\n\n.op-hs-bal-value {\n  font-family: \"Anthropic Sans Web Text\", \"Segoe UI\", -apple-system, BlinkMacSystemFont, sans-serif;\n  font-size: 19px;\n  font-weight: 700;\n  line-height: 24px;\n  letter-spacing: -0.02em;\n  color: var(--op-text-1, #ffffff);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-bal-mini-name-wrap {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.op-hs-bal-dot {\n  flex: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #60a5fa;\n  box-shadow: 0 0 6px rgba(96, 165, 250, 0.65);\n}\n\n[data-source=\"aliyun\"] .op-hs-bal-dot {\n  background: #fbbf24;\n  box-shadow: 0 0 6px rgba(251, 191, 36, 0.65);\n}\n\n[data-source=\"kimi\"] .op-hs-bal-dot {\n  background: #34d399;\n  box-shadow: 0 0 6px rgba(52, 211, 153, 0.65);\n}\n\n.op-hs-bal-detail,\n.op-hs-bal-foot {\n  font-size: 10.5px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.78));\n  line-height: 15px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-bal-foot {\n  margin-top: auto;\n  padding-top: 2px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.66));\n}\n\n/* 模型堆叠柱状图与明细列表 */\n.op-hs-models-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.op-hs-empty {\n  padding: 24px 8px;\n  text-align: center;\n  font-size: 12px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.8));\n}\n\n.op-hs-focus-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 5px 9px;\n  border-radius: 8px;\n  background: rgba(255, 255, 255, 0.045);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n  font-size: 11px;\n}\n\n.op-hs-focus-info {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.op-hs-focus-reset {\n  appearance: none;\n  flex: none;\n  height: 22px;\n  padding: 0 8px;\n  border-radius: 6px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  background: rgba(255, 255, 255, 0.05);\n  color: var(--op-accent, #60a5fa);\n  font-family: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.op-hs-focus-reset:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.op-hs-chart {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.op-hs-chart-plot {\n  position: relative;\n  height: 144px;\n  margin-left: 42px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.op-hs-chart-tick {\n  position: absolute;\n  left: -42px;\n  width: 36px;\n  transform: translateY(50%);\n  text-align: right;\n  font-family: var(--op-font-mono, ui-monospace, monospace);\n  font-size: 10px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.72));\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-chart-bars {\n  position: absolute;\n  inset: 0;\n  z-index: 2;\n  display: flex;\n  align-items: flex-end;\n  gap: 2px;\n}\n\n.op-hs-chart-col {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  min-width: 0;\n  border-radius: 2px 2px 0 0;\n  overflow: hidden;\n  opacity: 0.82;\n  transition: opacity 140ms ease;\n}\n\n.op-hs-chart-col:hover {\n  opacity: 1;\n}\n\n.op-hs-chart-seg {\n  display: block;\n  width: 100%;\n  cursor: pointer;\n  transition: opacity 150ms ease, filter 150ms ease;\n}\n\n.op-hs-models-wrap[data-has-focus=\"1\"] [data-focus=\"dim\"] {\n  opacity: 0.22;\n}\n\n.op-hs-models-wrap[data-has-focus=\"1\"] .op-hs-chart-seg[data-focus=\"active\"] {\n  opacity: 1;\n  filter: brightness(1.18);\n}\n\n.op-hs-chart-svg {\n  position: absolute;\n  inset: 0;\n  z-index: 3;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  overflow: visible;\n  color: var(--op-accent, #60a5fa);\n}\n\n.op-hs-chart-grid {\n  stroke: rgba(255, 255, 255, 0.08);\n  stroke-width: 1;\n  stroke-dasharray: 2 4;\n}\n\n.op-hs-chart-line {\n  stroke: currentColor;\n  stroke-width: 1.6;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n\n.op-hs-chart-peak {\n  position: absolute;\n  z-index: 4;\n  width: 7px;\n  height: 7px;\n  margin: 0 0 -3.5px -3.5px;\n  border-radius: 999px;\n  background: var(--op-accent, #60a5fa);\n  box-shadow: 0 0 0 2px #0e1016, 0 0 8px var(--op-accent, #60a5fa);\n  pointer-events: none;\n}\n\n.op-hs-chart-axis {\n  position: relative;\n  height: 14px;\n  margin-left: 42px;\n}\n\n.op-hs-chart-label {\n  position: absolute;\n  top: 0;\n  font-family: var(--op-font-mono, ui-monospace, monospace);\n  font-size: 10px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.72));\n  white-space: nowrap;\n}\n\n.op-hs-models-list {\n  display: flex;\n  flex-direction: column;\n}\n\n.op-hs-model-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 6px;\n  border-radius: 7px;\n  cursor: pointer;\n  transition: background-color 130ms ease, opacity 140ms ease;\n}\n\n.op-hs-model-row:hover {\n  background: rgba(255, 255, 255, 0.055);\n}\n\n.op-hs-model-row[data-focus=\"active\"] {\n  background: color-mix(in srgb, var(--op-accent, #60a5fa) 14%, transparent);\n  box-shadow: inset 2px 0 0 var(--op-accent, #60a5fa);\n}\n\n.op-hs-model-swatch {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n}\n\n.op-hs-model-name {\n  flex: 1 1 auto;\n  min-width: 0;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--op-text-1, #f1f5f9);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.op-hs-model-meta {\n  flex: none;\n  font-family: var(--op-font-mono, ui-monospace, monospace);\n  font-size: 11px;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.78));\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-model-share {\n  flex: none;\n  width: 44px;\n  text-align: right;\n  font-family: var(--op-font-mono, ui-monospace, monospace);\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--op-text-1, #f8fafc);\n  font-variant-numeric: tabular-nums;\n}\n\n.op-hs-models-more {\n  appearance: none;\n  align-self: flex-start;\n  border: 0;\n  padding: 2px 4px;\n  background: transparent;\n  color: var(--op-text-3, rgba(148, 163, 184, 0.8));\n  font-family: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n}\n\n.op-hs-models-more:hover {\n  color: var(--op-text-1, #ffffff);\n}\n\n/* 浅色主题适配（Daylight Crystal / Warm Alabaster）：全量覆盖深色文字、边框、悬停与热力图梯度 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-home-studio-panel {\n  border-color: rgba(15, 23, 42, 0.12);\n  background-color: #ffffff;\n  background-image:\n    radial-gradient(108% 54px at 50% 0%, rgba(59, 130, 246, 0.06), transparent 74%),\n    linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(248, 250, 252, 0.65));\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.96),\n    0 14px 36px -14px rgba(15, 23, 42, 0.16),\n    0 2px 6px -2px rgba(15, 23, 42, 0.08);\n  color: var(--op-text-primary, #0f172a);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-body {\n  scrollbar-color: rgba(15, 23, 42, 0.18) transparent;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-tabs,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-pill-group {\n  background: rgba(15, 23, 42, 0.048);\n  border-color: rgba(15, 23, 42, 0.10);\n  box-shadow: none;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-tab,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-pill-btn {\n  color: var(--op-text-secondary, #475569);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-tab:hover:not([data-active=\"1\"]),\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-pill-btn:hover:not([data-active=\"1\"]) {\n  background: rgba(15, 23, 42, 0.06);\n  color: var(--op-text-primary, #0f172a);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-tab[data-active=\"1\"],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-pill-btn[data-active=\"1\"] {\n  background: #ffffff;\n  border-color: rgba(15, 23, 42, 0.12);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.10);\n  color: var(--op-text-primary, #0f172a);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-stat,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-card,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-mini,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-ws-select,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-exp-btn,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-mini-btn,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-focus-bar,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-focus-reset {\n  background: rgba(15, 23, 42, 0.03);\n  border-color: rgba(15, 23, 42, 0.10);\n  box-shadow: none;\n  color: var(--op-text-primary, #0f172a);\n  color-scheme: light;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-stat:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-card:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-ws-select:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-exp-btn:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-mini-btn:hover,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-focus-reset:hover {\n  background: rgba(15, 23, 42, 0.06);\n  border-color: rgba(15, 23, 42, 0.18);\n  box-shadow: none;\n  color: var(--op-text-primary, #0f172a);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-stat[data-skeleton=\"1\"] .op-hs-stat-value {\n  background: rgba(15, 23, 42, 0.09);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-ws-select option {\n  background: #ffffff;\n  color: #0f172a;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-side {\n  border-left-color: rgba(15, 23, 42, 0.09);\n}\n\n@media (max-width: 720px) {\n  body[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-side {\n    border-top-color: rgba(15, 23, 42, 0.09);\n  }\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-side-foot {\n  border-top-color: rgba(15, 23, 42, 0.09);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-mini-amt {\n  color: #059669;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-badge {\n  border-color: rgba(15, 23, 42, 0.12);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-badge[data-kind=\"ok\"] {\n  color: #047857;\n  border-color: rgba(5, 150, 105, 0.30);\n  background: rgba(16, 185, 129, 0.10);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-badge[data-kind=\"warn\"] {\n  color: #b45309;\n  border-color: rgba(217, 119, 6, 0.32);\n  background: rgba(245, 158, 11, 0.12);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-bal-badge[data-kind=\"err\"] {\n  color: #b91c1c;\n  border-color: rgba(220, 38, 38, 0.32);\n  background: rgba(239, 68, 68, 0.10);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-cell {\n  background: rgba(15, 23, 42, 0.065);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-cell[data-level=\"1\"] {\n  background: color-mix(in srgb, var(--op-accent, #2563eb) 22%, #e2e8f0);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-cell[data-level=\"2\"] {\n  background: color-mix(in srgb, var(--op-accent, #2563eb) 42%, #e2e8f0);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-cell[data-level=\"3\"] {\n  background: color-mix(in srgb, var(--op-accent, #2563eb) 64%, #e2e8f0);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-cell[data-level=\"4\"] {\n  background: color-mix(in srgb, #7c3aed 34%, var(--op-accent, #2563eb));\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-cell[data-level=\"5\"] {\n  background: color-mix(in srgb, #1e1b4b 30%, var(--op-accent, #2563eb));\n  box-shadow: 0 0 5px color-mix(in srgb, var(--op-accent, #2563eb) 36%, transparent);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-heat-tip {\n  background: rgba(15, 23, 42, 0.92);\n  color: #f8fafc;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-chart-plot {\n  border-bottom-color: rgba(15, 23, 42, 0.14);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-chart-grid {\n  stroke: rgba(15, 23, 42, 0.10);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-chart-peak {\n  box-shadow: 0 0 0 2px #ffffff, 0 0 6px var(--op-accent, #2563eb);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-hs-model-row:hover {\n  background: rgba(15, 23, 42, 0.055);\n}\n\n.op-hs-setup {\n  border: 0;\n  padding: 3px 6px;\n  border-radius: 6px;\n  background: var(--op-accent-soft);\n  color: var(--op-accent);\n  font-size: 12px;\n  cursor: pointer;\n}\n.op-hs-setup:hover { text-decoration: underline; }\r\n\n\n/* ============================================================================\n * Obsidian Prism 模型下拉菜单（极简三来源分组）与原版 22 粒子加速星场滑块样式\n * - 分组头纯文字 + 余额，无冗余图标\n * - 模型前采用官方正版矢量 Logo\n * - 推理等级滑块 1:1 复刻原版：逐帧 RGB 连续渐变 + 22 颗独立黄金比例星尘（等级越高粒子越多、速度越快）+ 匀变速物理追赶\n * ============================================================================ */\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-proxy-menu=\"1\"] [id$=\"-menu\"] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n  transition: none !important;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-composer-card] button[aria-haspopup=\"menu\"] {\n  white-space: nowrap;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border-radius: 999px;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n\n#op-model-popover {\n  position: fixed;\n  z-index: 1320;\n  width: 368px;\n  max-width: calc(100vw - 24px);\n  border-radius: 16px;\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.13));\n  background: rgba(15, 16, 20, 0.96);\n  color: var(--op-text-primary, #f1f5f9);\n  box-shadow:\n    0 24px 60px rgba(0, 0, 0, 0.72),\n    inset 0 1px 0 rgba(255, 255, 255, 0.07);\n  backdrop-filter: blur(22px) saturate(1.3);\n  -webkit-backdrop-filter: blur(22px) saturate(1.3);\n  overflow: hidden;\n  user-select: none;\n\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transform: translateY(8px) scale(0.985);\n  transform-origin: right bottom;\n  transition:\n    opacity 180ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 200ms cubic-bezier(0.22, 1, 0.36, 1),\n    visibility 0ms linear 190ms;\n}\n\n#op-model-popover[data-open=\"1\"] {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transform: translateY(0) scale(1);\n  transition:\n    opacity 190ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 210ms cubic-bezier(0.22, 1, 0.36, 1),\n    visibility 0ms linear 0ms;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] #op-model-popover {\n  background: rgba(250, 251, 255, 0.97);\n  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.85);\n}\n\n.op-mp-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 14px 8px;\n}\n\n.op-mp-title {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--op-text-muted, #94a3b8);\n}\n\n.op-mp-refresh {\n  width: 26px;\n  height: 26px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--op-text-muted, #94a3b8);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n\n.op-mp-refresh:hover {\n  background: var(--op-bg-hover, rgba(255, 255, 255, 0.08));\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-mp-refresh[data-spin=\"1\"] svg {\n  animation: op-spin 650ms linear infinite;\n}\n\n@keyframes op-spin {\n  to { transform: rotate(360deg); }\n}\n\n/* 三来源分组模型列表（分组头极简纯文字 + 余额） */\n.op-mp-list {\n  padding: 2px 8px 10px;\n  max-height: 296px;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  scrollbar-width: thin;\n  scrollbar-color: var(--op-border-default) transparent;\n}\n\n.op-mp-group {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.op-mp-group + .op-mp-group {\n  padding-top: 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.06);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-group + .op-mp-group {\n  border-top-color: rgba(15, 23, 42, 0.07);\n}\n\n.op-mp-group-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 2px 10px 4px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--op-text-muted, #94a3b8);\n  letter-spacing: 0.02em;\n}\n\n.op-mp-group-bal {\n  font-size: 11px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--op-status-success, #34d399);\n}\n\n.op-mp-row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 10px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--op-text-primary, #f1f5f9);\n  font-family: inherit;\n  font-size: 13.5px;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 140ms ease, transform 120ms ease;\n}\n\n.op-mp-row:hover {\n  background: rgba(255, 255, 255, 0.065);\n}\n\n.op-mp-row:active {\n  transform: scale(0.99);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-row:hover {\n  background: rgba(15, 23, 42, 0.05);\n}\n\n.op-mp-row[data-active=\"1\"] {\n  background: rgba(255, 255, 255, 0.09);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-row[data-active=\"1\"] {\n  background: rgba(37, 99, 235, 0.09);\n}\n\n.op-mp-row-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  min-width: 0;\n  flex: 1;\n}\n\n.op-mp-glyph {\n  width: 17px;\n  height: 17px;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.op-mp-name {\n  font-weight: 500;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.op-mp-effort-badge {\n  font-size: 11px;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n\n.op-mp-meta-pill {\n  font-size: 10px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  border: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.10));\n  color: var(--op-text-muted, #94a3b8);\n  flex-shrink: 0;\n  font-variant-numeric: tabular-nums;\n}\n\n.op-mp-check {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n/* ============================================================================\n * 原版 AntigravityCodexEffortSlider 22 粒子加速星场 + 逐帧连续颜色渐变\n * ============================================================================ */\n.op-mp-effort-sec {\n  padding: 12px 14px 14px;\n  border-top: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n}\n\n.op-mp-effort-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 11px;\n}\n\n.op-mp-effort-title {\n  font-size: 13px;\n  color: var(--op-text-secondary, #cbd5e1);\n}\n\n@keyframes op-text-rise {\n  0% { opacity: 0.15; transform: translateY(20%) scale(0.97); }\n  60% { opacity: 1; transform: translateY(-2%) scale(1.02); }\n  100% { opacity: 1; transform: none; }\n}\n\n.op-mp-effort-val {\n  display: inline-block;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.01em;\n  transition: color 220ms ease, text-shadow 220ms ease;\n}\n\n.op-mp-effort-val[data-rise=\"1\"] {\n  animation: op-text-rise 240ms cubic-bezier(0.2, 0.85, 0.3, 1);\n}\n\n.op-star-slider {\n  position: relative;\n  height: 28px;\n  border-radius: 999px;\n  background: rgba(128, 128, 145, 0.18);\n  box-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.28),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06),\n    0 0 calc(var(--op-energy, 0) * 18px) rgba(168, 85, 247, calc(var(--op-energy, 0) * 0.52));\n  cursor: pointer;\n  touch-action: none;\n  overflow: visible;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-star-slider {\n  background: rgba(15, 23, 42, 0.09);\n  box-shadow:\n    inset 0 1px 2px rgba(15, 23, 42, 0.10),\n    0 0 calc(var(--op-energy, 0) * 14px) rgba(124, 58, 237, calc(var(--op-energy, 0) * 0.32));\n}\n\n/* 填充条：宽度与多段连续 RGB 渐变完全由 rAF 物理引擎实时计算，彻底零跳变 */\n.op-star-fill {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: calc(var(--op-fill, 14px) + 14px);\n  border-radius: 999px;\n  background: var(--op-fill-bg, #4d93f8);\n  overflow: hidden;\n  pointer-events: none;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.20);\n}\n\n/* 原版斜向流光扫射，周期随思考程度动态加快（--op-sweep-dur） */\n@keyframes op-star-sweep {\n  0% { transform: translate3d(-110%, 0, 0) skewX(-18deg); opacity: 0; }\n  12%, 88% { opacity: 1; }\n  100% { transform: translate3d(260%, 0, 0) skewX(-18deg); opacity: 0; }\n}\n\n.op-star-sweep {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  width: 44%;\n  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.18) 50%, transparent 100%);\n  opacity: calc(var(--op-energy, 0) * 0.95);\n  animation: op-star-sweep var(--op-sweep-dur, 2.4s) linear infinite;\n  pointer-events: none;\n}\n\n/* 22 颗独立黄金比例星尘容器（裁切在填充条内，越向右、档位越高，粒子越多且飞得越快） */\n.op-star-particles {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  width: calc(var(--op-fill, 14px) + 14px);\n  border-radius: 999px;\n  overflow: hidden;\n  pointer-events: none;\n  opacity: var(--op-stars-opacity, 0);\n}\n\n@keyframes op-particle-flight {\n  0% { transform: translate3d(0, 0, 0); opacity: 0; }\n  8%, 92% { opacity: 1; }\n  100% { transform: translate3d(320px, 0, 0); opacity: 0; }\n}\n\n.op-star-p {\n  position: absolute;\n  left: -6px;\n  width: 3px;\n  height: 3px;\n  margin-top: -1.5px;\n  animation-name: op-particle-flight;\n  animation-timing-function: linear;\n  animation-iteration-count: infinite;\n  will-change: transform, opacity;\n}\n\n.op-star-p-dot {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 50%;\n  background: #f5f3ff;\n  box-shadow: 0 0 5px rgba(216, 180, 254, 0.95);\n  opacity: var(--op-b, 0.85);\n}\n\n/* 轨道刻度点 */\n.op-star-dots {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n\n.op-star-dot {\n  position: absolute;\n  top: 50%;\n  width: 4px;\n  height: 4px;\n  border-radius: 50%;\n  transform: translate(-50%, -50%);\n  background: rgba(255, 255, 255, 0.28);\n  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;\n}\n\n.op-star-dot[data-reached=\"1\"] {\n  background: rgba(245, 243, 255, 0.95);\n  box-shadow: 0 0 6px rgba(216, 180, 254, 0.92);\n  transform: translate(-50%, -50%) scale(1.15);\n}\n\n/* 滑块圆点与切档光环爆发 */\n@keyframes op-knob-bloom {\n  0% { opacity: 0.92; transform: translate(-50%, -50%) scale(0.92); }\n  35% { opacity: 0.72; transform: translate(-50%, -50%) scale(1.75); }\n  100% { opacity: 0; transform: translate(-50%, -50%) scale(2.15); }\n}\n\n@keyframes op-knob-flash {\n  0% { transform: translate(-50%, -50%) scale(0.92); }\n  35% { transform: translate(-50%, -50%) scale(1.14); }\n  100% { transform: translate(-50%, -50%) scale(1); }\n}\n\n.op-star-thumb {\n  position: absolute;\n  top: 50%;\n  left: var(--op-fill, 14px);\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 35% 30%, #ffffff 0%, #f5f3ff 78%, #ddd6fe 100%);\n  transform: translate(-50%, -50%);\n  box-shadow:\n    0 2px 10px rgba(0, 0, 0, 0.44),\n    0 0 calc(8px + var(--op-energy, 0) * 14px) rgba(192, 132, 252, calc(0.35 + var(--op-energy, 0) * 0.55));\n  pointer-events: none;\n  transition: transform 140ms ease;\n}\n\n.op-star-thumb::after {\n  content: \"\";\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(216, 180, 254, 0.65) 0%, rgba(168, 85, 247, 0.25) 55%, transparent 78%);\n  opacity: 0;\n  pointer-events: none;\n  transform: translate(-50%, -50%) scale(0.8);\n}\n\n.op-star-slider[data-burst=\"1\"] .op-star-thumb {\n  animation: op-knob-flash 260ms cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.op-star-slider[data-burst=\"1\"] .op-star-thumb::after {\n  animation: op-knob-bloom 360ms cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n\n.op-star-slider[data-dragging=\"1\"] .op-star-thumb {\n  transform: translate(-50%, -50%) scale(0.93);\n}\n\n.op-star-slider:hover:not([data-dragging=\"1\"]) .op-star-thumb {\n  transform: translate(-50%, -50%) scale(1.06);\n}\n\n.op-mp-effort-empty {\n  font-size: 11px;\n  color: var(--op-text-muted, #94a3b8);\n}\n\n.op-mp-action-row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 11px 14px;\n  border: 0;\n  border-top: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  background: transparent;\n  color: var(--op-text-secondary, #cbd5e1);\n  font-family: inherit;\n  font-size: 13px;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n\n.op-mp-action-row:hover {\n  background: rgba(255, 255, 255, 0.05);\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-mp-action-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.op-mp-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 11px 14px 12px;\n  border-top: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  background: rgba(255, 255, 255, 0.02);\n}\n\n.op-mp-foot-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.op-mp-foot-title {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--op-text-primary, #f1f5f9);\n  font-variant-numeric: tabular-nums;\n}\n\n.op-mp-foot-sub {\n  font-size: 11px;\n  color: var(--op-text-muted, #94a3b8);\n  font-variant-numeric: tabular-nums;\n}\n\n.op-mp-foot-btn {\n  flex-shrink: 0;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.14));\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--op-text-primary, #f1f5f9);\n  font-size: 11.5px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n\n.op-mp-foot-btn:hover {\n  background: rgba(255, 255, 255, 0.11);\n  border-color: var(--op-accent-border, rgba(96, 165, 250, 0.36));\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-group-bal {\n  color: #059669;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-star-dot {\n  background: rgba(15, 23, 42, 0.24);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-action-row:hover {\n  background: rgba(15, 23, 42, 0.045);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-footer {\n  background: rgba(15, 23, 42, 0.025);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-foot-btn {\n  background: rgba(15, 23, 42, 0.05);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-mp-foot-btn:hover {\n  background: rgba(15, 23, 42, 0.09);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-win-blur=\"1\"] .op-star-p,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-win-blur=\"1\"] .op-star-sweep {\n  animation-play-state: paused !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #op-model-popover,\n  .op-star-p,\n  .op-star-sweep {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\n\n/* ============================================================================\n * Obsidian Prism 动态光学特效、丝滑光标与输入框上沿像素伴侣样式\n * ============================================================================ */\n\n/* 1. 对话底沿黑曜棱镜柔光（Conv Aura：直接挂载到 [data-phase=\"active\"] 内最底层，衬在输入框正背后与底沿两侧，正文阅读区保持纯净深黑） */\n@keyframes op-conv-aura-drift {\n  0%, 100% {\n    transform: translate3d(-3%, 0, 0) scale(1);\n  }\n  50% {\n    transform: translate3d(3%, -3%, 0) scale(1.06, 1.09);\n  }\n}\n\n@keyframes op-conv-aura-pulse {\n  0%, 100% {\n    transform: translate3d(0, 0, 0) scale(1);\n    filter: brightness(1);\n  }\n  50% {\n    transform: translate3d(0, -6px, 0) scale(1.05, 1.12);\n    filter: brightness(1.24);\n  }\n}\n\n/* 暗色对话极光强度档位与环境强度缩放系数 */\nbody[data-dsh-obsidian-prism=\"1\"] {\n  --op-aura-scale: 1;\n  --op-aura-o: 0.56;\n}\nbody[data-dsh-obsidian-prism=\"1\"][data-op-ambient=\"70\"] { --op-aura-scale: 0.72; }\nbody[data-dsh-obsidian-prism=\"1\"][data-op-ambient=\"35\"] { --op-aura-scale: 0.42; }\nbody[data-dsh-obsidian-prism=\"1\"][data-op-ambient=\"0\"] { --op-aura-scale: 0; }\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-dark-aura=\"subtle\"] { --op-aura-o: 0.54; }\nbody[data-dsh-obsidian-prism=\"1\"][data-op-dark-aura=\"balanced\"] { --op-aura-o: 0.78; }\nbody[data-dsh-obsidian-prism=\"1\"][data-op-dark-aura=\"vivid\"] { --op-aura-o: 1; }\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] { --op-aura-o: 0.34; }\n\n/* 建立对话舞台层叠上下文，移除底栏多余实心黑底遮挡，让极光稳稳透在实体黑曜输入框正后方 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-phase=\"active\"] {\n  position: relative;\n  isolation: isolate;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-conv-aura=\"1\"] [data-phase=\"active\"] > :not(#op-conv-aura-layer) {\n  position: relative;\n  z-index: 2;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-conv-aura=\"1\"] [data-phase=\"active\"] [data-composer-seat],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-conv-aura=\"1\"] [data-phase=\"active\"] [data-conversation-scroll] {\n  background-color: transparent !important;\n  background-image: none !important;\n}\n\n#op-conv-aura-layer {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: min(360px, 44%);\n  pointer-events: none;\n  z-index: 1;\n  overflow: hidden;\n  opacity: 0;\n  transition: opacity 380ms ease;\n}\n\n#op-conv-aura-layer[data-docked=\"stage\"] {\n  position: absolute;\n}\n\n#op-conv-aura-layer[data-active=\"1\"] {\n  opacity: calc(var(--op-aura-o, 0.56) * var(--op-aura-scale, 1));\n}\n\n#op-conv-aura-layer[data-aura-sleep=\"1\"] .op-aura-wide,\n#op-conv-aura-layer[data-aura-sleep=\"1\"] .op-aura-core {\n  animation-play-state: paused !important;\n}\n\n/* 外层宽幅黑曜棱镜三色柔光（顶部羽化消融进深黑，绝不污染上半屏文字） */\n.op-aura-wide {\n  position: absolute;\n  left: -6%;\n  right: -6%;\n  bottom: 0;\n  height: 100%;\n  background-image:\n    radial-gradient(56% 80% at 50% 106%, color-mix(in srgb, var(--op-accent, #60a5fa) 44%, transparent) 0%, transparent 72%),\n    radial-gradient(42% 72% at 24% 104%, rgba(56, 189, 248, 0.28) 0%, transparent 70%),\n    radial-gradient(42% 72% at 76% 104%, rgba(139, 92, 246, 0.24) 0%, transparent 70%);\n  -webkit-mask-image: linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 44%, rgba(0, 0, 0, 0) 100%);\n  mask-image: linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 44%, rgba(0, 0, 0, 0) 100%);\n  animation: op-conv-aura-drift 13s ease-in-out infinite;\n  transition: background-image 420ms ease;\n}\n\n/* 输入框正下方聚焦棱镜托光带（营造实体黑曜输入框漂浮在光学底座上的层次） */\n.op-aura-core {\n  position: absolute;\n  left: 6%;\n  right: 6%;\n  bottom: -18px;\n  height: 175px;\n  background: radial-gradient(\n    ellipse 64% 74% at 50% 100%,\n    color-mix(in srgb, var(--op-accent, #60a5fa) 42%, transparent) 0%,\n    rgba(56, 189, 248, 0.20) 38%,\n    rgba(167, 139, 250, 0.12) 64%,\n    transparent 84%\n  );\n  filter: blur(24px);\n  transition: background 420ms ease;\n}\n\n/* 暖炭黑配色下的底沿微光自然切换为温润琥珀金调 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-palette=\"warm\"][data-op-accent=\"follow\"] #op-conv-aura-layer .op-aura-wide {\n  background-image:\n    radial-gradient(56% 80% at 50% 106%, rgba(245, 158, 11, 0.36) 0%, transparent 72%),\n    radial-gradient(42% 72% at 24% 104%, rgba(251, 191, 36, 0.24) 0%, transparent 70%),\n    radial-gradient(42% 72% at 76% 104%, rgba(217, 119, 6, 0.20) 0%, transparent 70%);\n}\n\n/* 运行中（思考/流式输出）：底沿极光提亮并加速呼吸律动 */\n#op-conv-aura-layer[data-phase=\"running\"] .op-aura-wide {\n  background-image:\n    radial-gradient(60% 86% at 50% 104%, rgba(56, 189, 248, 0.54) 0%, transparent 72%),\n    radial-gradient(46% 76% at 22% 100%, color-mix(in srgb, var(--op-accent, #60a5fa) 42%, transparent) 0%, transparent 70%),\n    radial-gradient(46% 76% at 78% 100%, rgba(167, 139, 250, 0.38) 0%, transparent 70%);\n  animation: op-conv-aura-pulse 3.4s ease-in-out infinite;\n}\n\n/* 等待审批/提问：底沿切换为克制琥珀金呼吸提醒 */\n#op-conv-aura-layer[data-phase=\"awaiting\"] .op-aura-wide {\n  background-image:\n    radial-gradient(58% 82% at 50% 104%, rgba(251, 191, 36, 0.48) 0%, transparent 72%),\n    radial-gradient(44% 72% at 28% 100%, rgba(245, 158, 11, 0.30) 0%, transparent 70%),\n    radial-gradient(44% 72% at 72% 100%, rgba(252, 211, 77, 0.22) 0%, transparent 70%);\n  animation: op-conv-aura-pulse 2.6s ease-in-out infinite;\n}\n\n#op-conv-aura-layer[data-phase=\"awaiting\"] .op-aura-core {\n  background: radial-gradient(ellipse 64% 74% at 50% 100%, rgba(251, 191, 36, 0.38) 0%, rgba(245, 158, 11, 0.16) 46%, transparent 82%);\n}\n\n/* 报错态：底沿切换为柔和绯红提示 */\n#op-conv-aura-layer[data-phase=\"error\"] .op-aura-wide {\n  background-image:\n    radial-gradient(56% 80% at 50% 104%, rgba(248, 113, 113, 0.46) 0%, transparent 72%),\n    radial-gradient(42% 72% at 28% 100%, rgba(239, 68, 68, 0.28) 0%, transparent 70%);\n}\n\n#op-conv-aura-layer[data-phase=\"error\"] .op-aura-core {\n  background: radial-gradient(ellipse 64% 74% at 50% 100%, rgba(248, 113, 113, 0.36) 0%, rgba(239, 68, 68, 0.14) 46%, transparent 82%);\n}\n\n/* 首页深海微光背景（直接嵌入 [data-phase=\"hero\"] 内部 z-index:-2，绝不遮挡前景卡片；已移除网格点阵，只保留纯净微光与跃海鲸鱼） */\n@keyframes op-hero-aurora-drift {\n  0%, 100% {\n    transform: translate3d(-4%, -2%, 0) scale(1);\n    opacity: 0.72;\n  }\n  50% {\n    transform: translate3d(4%, 3%, 0) scale(1.08);\n    opacity: 0.96;\n  }\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-hero-fx=\"1\"] [data-phase=\"hero\"] [data-conversation-scroll] {\n  position: relative;\n  z-index: 1;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-hero-fx=\"1\"]:not([data-op-perf=\"performance\"]) [data-phase=\"hero\"]::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -2;\n  pointer-events: none;\n  background-image:\n    radial-gradient(62% 48% at 50% 24%, color-mix(in srgb, var(--op-accent, #60a5fa) 22%, transparent), transparent 72%),\n    radial-gradient(48% 42% at 24% 62%, rgba(139, 92, 246, 0.14), transparent 70%),\n    radial-gradient(46% 42% at 78% 58%, rgba(56, 189, 248, 0.13), transparent 70%);\n  animation: op-hero-aurora-drift 11s ease-in-out infinite;\n}\n\n/* 增强官方首页跃海代码/点阵鲸鱼 canvas[data-home-whale]：去除灰阶压暗，赋予清晰耀眼的黑曜棱镜蓝青光泽 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-hero-fx=\"1\"] [data-phase=\"hero\"] canvas[data-home-whale] {\n  opacity: 0.56 !important;\n  filter: drop-shadow(0 0 18px color-mix(in srgb, var(--op-accent, #60a5fa) 42%, transparent)) !important;\n  color: color-mix(in srgb, var(--op-accent, #60a5fa) 78%, #e0f2fe) !important;\n  --home-whale-code-ink: color-mix(in srgb, var(--op-accent, #60a5fa) 66%, #f0f9ff) !important;\n  transition: opacity 320ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"][data-op-hero-fx=\"1\"] [data-phase=\"hero\"] canvas[data-home-whale] {\n  opacity: 0.36 !important;\n  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--op-accent, #2563eb) 28%, transparent)) !important;\n  color: var(--op-accent, #2563eb) !important;\n  --home-whale-code-ink: var(--op-accent, #1d4ed8) !important;\n}\n\n/* 窗口失焦时暂停首页背景呼吸，确保 0fps 休眠 */\nbody[data-dsh-obsidian-prism=\"1\"][data-op-win-blur=\"1\"] [data-phase=\"hero\"]::before {\n  animation-play-state: paused !important;\n}\n\n.op-hero-ripple {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  pointer-events: none;\n}\n\n/* 2. Prism Rim 鼠标追光棱镜描边环（原版 CSS content-box exclude 遮罩，0px 误差重合真实圆角边框） */\n.op-prism-rim-ring {\n  position: absolute;\n  inset: -1px;\n  padding: 1px;\n  border-radius: inherit;\n  corner-shape: inherit;\n  box-sizing: border-box;\n  pointer-events: none;\n  z-index: 7;\n  opacity: var(--op-rim-o, 0);\n  background: radial-gradient(\n    var(--op-rim-r, 220px) circle at var(--op-rim-x, -9999px) var(--op-rim-y, -9999px),\n    var(--op-rim-c0, #ffffff) 0%,\n    var(--op-rim-c1, #60a5fa) 24%,\n    var(--op-rim-c2, #a78bfa) 56%,\n    var(--op-rim-c3, #38bdf8) 84%,\n    transparent 100%\n  );\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);\n  transition: opacity 160ms ease;\n}\n\n/* 3. 丝滑输入光标叠加层 */\n#op-smooth-caret {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 2px;\n  height: 18px;\n  border-radius: 2px;\n  pointer-events: none;\n  z-index: 1250;\n  background: var(--op-accent, #60a5fa);\n  box-shadow: 0 0 8px var(--op-accent, #60a5fa);\n  opacity: 0;\n  transition: transform 65ms cubic-bezier(0.22, 1, 0.36, 1), opacity 120ms ease;\n}\n\n#op-smooth-caret[data-visible=\"1\"] {\n  opacity: 0.92;\n}\n\n/* 4. 输入框上沿黑曜棱镜原版方块像素小鲸鱼桌宠（1:1 复刻 dual-mascot-rig.js PX=3 96x84 画布） */\n#op-mascot-host.op-prism-whale {\n  position: absolute;\n  right: 14px;\n  bottom: calc(100% - 4px);\n  z-index: 8;\n  width: 96px;\n  height: 84px;\n  pointer-events: none;\n  user-select: none;\n}\n\n#op-mascot-host.op-prism-whale:not([data-ready=\"1\"]) {\n  visibility: hidden;\n}\n\n.op-whale-canvas {\n  display: block;\n  width: 96px;\n  height: 84px;\n  image-rendering: pixelated;\n  image-rendering: crisp-edges;\n  pointer-events: none;\n}\n\n.op-whale-hit {\n  position: absolute;\n  left: 20px;\n  top: 48px;\n  width: 58px;\n  height: 36px;\n  pointer-events: auto;\n  touch-action: none;\n  cursor: pointer;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .op-aura-wide,\n  body[data-dsh-obsidian-prism=\"1\"] [data-phase=\"hero\"]::before {\n    animation: none !important;\n  }\n  #op-smooth-caret {\n    transition: none !important;\n  }\n}\n\n\n/* ============================================================================\n * Obsidian Prism 全站统一 UI 动效与黑曜玻璃弹层交互层（motion.css）\n *\n * 设计原则：\n * 1. 所有弹层入场均采用 CSS 独立属性 translate / scale / opacity，绝不覆盖宿主\n *    Floating UI / Popper 内联的 transform 定位矩阵，确保零错位、零跳动；\n * 2. 配合 ui-motion.js 的 Ghost Fade-Out 引擎，让 React 条件渲染卸载的原生菜单与\n *    弹窗在关闭时也拥有与我们自研浮层一致的丝滑淡出动效；\n * 3. 性能模式（performance）与 prefers-reduced-motion 下自动归零，不额外耗电。\n * ============================================================================ */\n\n@keyframes op-pop-in-up {\n  from {\n    opacity: 0;\n    translate: 0 7px;\n    scale: 0.985;\n  }\n  to {\n    opacity: 1;\n    translate: 0 0;\n    scale: 1;\n  }\n}\n\n@keyframes op-pop-in-soft {\n  from {\n    opacity: 0;\n    translate: 0 -5px;\n    scale: 0.978;\n  }\n  to {\n    opacity: 1;\n    translate: 0 0;\n    scale: 1;\n  }\n}\n\n@keyframes op-dialog-in {\n  from {\n    opacity: 0;\n    translate: 0 8px;\n    scale: 0.972;\n  }\n  to {\n    opacity: 1;\n    translate: 0 0;\n    scale: 1;\n  }\n}\n\n@keyframes op-tip-in {\n  from {\n    opacity: 0;\n    translate: 0 3px;\n    scale: 0.96;\n  }\n  to {\n    opacity: 1;\n    translate: 0 0;\n    scale: 1;\n  }\n}\n\n/* 1. 输入框斜杠指令 / + 添加 / @ 引用浮层（向上丝滑淡入 + 黑曜熏黑毛玻璃） */\nbody[data-dsh-obsidian-prism=\"1\"] [data-trigger-menu] {\n  border: 1px solid var(--op-border-strong, rgba(255, 255, 255, 0.13)) !important;\n  border-radius: 16px !important;\n  background-color: var(--op-bg-popover, rgba(16, 18, 25, 0.94)) !important;\n  background-image:\n    radial-gradient(110% 48px at 50% 0%, rgba(168, 200, 255, 0.07), transparent 72%),\n    linear-gradient(180deg, rgba(255, 255, 255, 0.03), transparent 40%) !important;\n  box-shadow:\n    0 20px 52px -12px rgba(0, 0, 0, 0.72),\n    0 4px 14px -2px rgba(0, 0, 0, 0.4),\n    inset 0 1px 0 rgba(235, 243, 255, 0.13) !important;\n  backdrop-filter: blur(22px) saturate(1.32) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(1.32) !important;\n  overflow: visible !important;\n  transform-origin: center bottom;\n  animation: op-pop-in-up 200ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-trigger-menu] > [role=\"listbox\"] {\n  border-radius: 12px;\n  overflow-x: hidden;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-trigger-menu] {\n  border-color: rgba(15, 23, 42, 0.12) !important;\n  background-color: rgba(252, 253, 255, 0.95) !important;\n  box-shadow:\n    0 18px 46px -12px rgba(15, 23, 42, 0.18),\n    inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;\n}\n\n/* 2. 侧栏筛选/排序、右键菜单、工作区选择、权限下拉等所有宿主原生菜单 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"menu\"]:not([id^=\"op-\"]),\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"listbox\"]:not([data-trigger-menu] [role=\"listbox\"]):not([id^=\"op-\"]) {\n  box-sizing: border-box;\n  overflow-x: hidden !important;\n  border-radius: 14px;\n  background-color: var(--op-bg-popover, rgba(16, 18, 25, 0.96));\n  background-image:\n    radial-gradient(110% 42px at 50% 0%, rgba(168, 200, 255, 0.065), transparent 72%),\n    linear-gradient(180deg, rgba(255, 255, 255, 0.028), transparent 38%);\n  box-shadow:\n    0 0 0 1px var(--op-border-strong, rgba(255, 255, 255, 0.13)),\n    0 22px 54px -12px rgba(0, 0, 0, 0.74),\n    0 4px 12px -2px rgba(0, 0, 0, 0.42),\n    inset 0 1px 0 rgba(235, 243, 255, 0.12);\n  backdrop-filter: blur(22px) saturate(1.3);\n  -webkit-backdrop-filter: blur(22px) saturate(1.3);\n  animation: op-pop-in-soft 190ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"menu\"]:not([id^=\"op-\"]) > *,\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"listbox\"]:not([id^=\"op-\"]) > * {\n  max-width: 100%;\n  box-sizing: border-box;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"menu\"]:not([id^=\"op-\"]),\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"listbox\"]:not([data-trigger-menu] [role=\"listbox\"]):not([id^=\"op-\"]) {\n  background-color: rgba(252, 253, 255, 0.97);\n  box-shadow:\n    0 0 0 1px rgba(15, 23, 42, 0.12),\n    0 18px 46px -12px rgba(15, 23, 42, 0.18),\n    inset 0 1px 0 rgba(255, 255, 255, 0.94);\n}\n\n/* 3. 原生弹窗 / 设置对话框 / 审批卡 / 全局面板 / Tooltip 淡入 */\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"dialog\"]:not([id^=\"op-\"]),\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"alertdialog\"]:not([id^=\"op-\"]),\nbody[data-dsh-obsidian-prism=\"1\"] [data-global-panel] {\n  animation: op-dialog-in 210ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"tooltip\"]:not([id^=\"op-\"]) {\n  animation: op-tip-in 150ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-approval-key],\nbody[data-dsh-obsidian-prism=\"1\"] [data-question-key],\nbody[data-dsh-obsidian-prism=\"1\"] [data-queue-dock],\nbody[data-dsh-obsidian-prism=\"1\"] [data-testid=\"todo-panel\"] {\n  animation: op-pop-in-up 210ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\n/* 4. 菜单项与斜杠指令行：零盒模型偏移、零横向抖动的柔滑玻璃高亮（仅用 background + inset box-shadow） */\nbody[data-dsh-obsidian-prism=\"1\"] [data-trigger-menu] [role=\"option\"],\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"menu\"]:not([id^=\"op-\"]) :is([role=\"menuitem\"], [role=\"menuitemradio\"], [role=\"menuitemcheckbox\"]),\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"listbox\"]:not([id^=\"op-\"]) [role=\"option\"] {\n  border-radius: 10px;\n  transition:\n    background-color 140ms cubic-bezier(0.22, 1, 0.36, 1),\n    color 140ms ease,\n    box-shadow 150ms ease;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] [data-trigger-menu] [role=\"option\"][aria-selected=\"true\"],\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"menu\"]:not([id^=\"op-\"]) :is([role=\"menuitem\"], [role=\"menuitemradio\"], [role=\"menuitemcheckbox\"]):is(:hover, [data-highlighted], [aria-selected=\"true\"]),\nbody[data-dsh-obsidian-prism=\"1\"] [role=\"listbox\"]:not([id^=\"op-\"]) [role=\"option\"]:is(:hover, [aria-selected=\"true\"]) {\n  background-color: rgba(255, 255, 255, 0.085);\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, 0.09),\n    inset 0 1px 0 rgba(255, 255, 255, 0.08);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [data-trigger-menu] [role=\"option\"][aria-selected=\"true\"],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"menu\"]:not([id^=\"op-\"]) :is([role=\"menuitem\"], [role=\"menuitemradio\"], [role=\"menuitemcheckbox\"]):is(:hover, [data-highlighted], [aria-selected=\"true\"]),\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] [role=\"listbox\"]:not([id^=\"op-\"]) [role=\"option\"]:is(:hover, [aria-selected=\"true\"]) {\n  background-color: rgba(15, 23, 42, 0.06);\n  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);\n}\n\n/* 5. 全站触发按钮、下拉按钮、Tab 与折叠按钮：统一柔滑过渡、展开高亮与轻弹按压 */\nbody[data-dsh-obsidian-prism=\"1\"] :is(\n  button[aria-haspopup],\n  [role=\"tab\"],\n  button[data-process-activity],\n  [data-composer-card] button,\n  [data-sidebar-workspace-header] button,\n  [data-sidebar-toggle]\n) {\n  transition:\n    background-color 160ms cubic-bezier(0.22, 1, 0.36, 1),\n    border-color 160ms cubic-bezier(0.22, 1, 0.36, 1),\n    color 150ms ease,\n    box-shadow 170ms ease,\n    opacity 150ms ease,\n    scale 120ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] :is(\n  button[aria-haspopup],\n  [role=\"tab\"],\n  button[data-process-activity],\n  [data-composer-card] button,\n  [data-sidebar-workspace-header] button,\n  [data-sidebar-toggle]\n):active:not(:disabled) {\n  scale: 0.96;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"] button[aria-haspopup][aria-expanded=\"true\"] {\n  background-color: rgba(255, 255, 255, 0.09);\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.11);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] button[aria-haspopup][aria-expanded=\"true\"] {\n  background-color: rgba(15, 23, 42, 0.075);\n  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.1);\n}\n\n/* 折叠区（思考过程 / 工具步骤）柔和展开淡入 */\nbody[data-dsh-obsidian-prism=\"1\"] [data-step-process-body],\nbody[data-dsh-obsidian-prism=\"1\"] [data-variant=\"think\"][data-expanded] {\n  animation: op-tip-in 170ms cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\n/* 6. Ghost Fade-Out 残影退场层（承载 React 卸载瞬间弹层的丝滑淡出） */\n#op-motion-ghost-layer {\n  position: fixed;\n  inset: 0;\n  z-index: 1290;\n  pointer-events: none;\n  overflow: hidden;\n}\n\n.op-motion-ghost {\n  position: fixed !important;\n  margin: 0 !important;\n  pointer-events: none !important;\n  animation: none !important;\n  opacity: 1;\n  translate: 0 0;\n  scale: 1;\n  will-change: opacity, translate, scale;\n  transition:\n    opacity 165ms cubic-bezier(0.22, 1, 0.36, 1),\n    translate 175ms cubic-bezier(0.22, 1, 0.36, 1),\n    scale 175ms cubic-bezier(0.22, 1, 0.36, 1) !important;\n}\n\n.op-motion-ghost[data-exit=\"1\"] {\n  opacity: 0 !important;\n  scale: 0.978 !important;\n}\n\n.op-motion-ghost[data-dir=\"up\"][data-exit=\"1\"] {\n  translate: 0 7px !important;\n}\n\n.op-motion-ghost[data-dir=\"down\"][data-exit=\"1\"] {\n  translate: 0 -5px !important;\n}\n\n/* 7. 性能档位与无障碍减少动效保护 */\n@media (prefers-reduced-motion: reduce) {\n  body[data-dsh-obsidian-prism=\"1\"] [data-trigger-menu],\n  body[data-dsh-obsidian-prism=\"1\"] [role=\"menu\"]:not([id^=\"op-\"]),\n  body[data-dsh-obsidian-prism=\"1\"] [role=\"listbox\"]:not([id^=\"op-\"]),\n  body[data-dsh-obsidian-prism=\"1\"] [role=\"dialog\"]:not([id^=\"op-\"]),\n  body[data-dsh-obsidian-prism=\"1\"] [role=\"alertdialog\"]:not([id^=\"op-\"]),\n  body[data-dsh-obsidian-prism=\"1\"] [role=\"tooltip\"]:not([id^=\"op-\"]),\n  body[data-dsh-obsidian-prism=\"1\"] [data-global-panel],\n  body[data-dsh-obsidian-prism=\"1\"] [data-approval-key],\n  body[data-dsh-obsidian-prism=\"1\"] [data-question-key],\n  body[data-dsh-obsidian-prism=\"1\"] [data-step-process-body] {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-perf=\"performance\"] [data-trigger-menu],\nbody[data-dsh-obsidian-prism=\"1\"][data-op-perf=\"performance\"] [role=\"menu\"]:not([id^=\"op-\"]),\nbody[data-dsh-obsidian-prism=\"1\"][data-op-perf=\"performance\"] [role=\"listbox\"]:not([id^=\"op-\"]),\nbody[data-dsh-obsidian-prism=\"1\"][data-op-perf=\"performance\"] [role=\"dialog\"]:not([id^=\"op-\"]) {\n  animation: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\n\n/* ============================================================================\n * Obsidian Prism 右侧 Prism Dock 控制中心（Alt+Shift+P）\n * ============================================================================ */\n\n#op-dock-trigger {\n  position: fixed;\n  right: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  z-index: 1220;\n  width: 34px;\n  height: 34px;\n  border-radius: 12px;\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.14));\n  background: var(--op-bg-elevated, rgba(19, 20, 24, 0.90));\n  color: var(--op-accent, #60a5fa);\n  font-size: 16px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  box-shadow: var(--op-shadow-surface, 0 10px 28px rgba(0, 0, 0, 0.42)), inset 0 1px 0 var(--op-glass-sheen, rgba(255, 255, 255, 0.06));\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease;\n}\n\n#op-dock-trigger:hover {\n  transform: translateY(-50%) scale(1.06);\n  border-color: var(--op-accent-border, rgba(96, 165, 250, 0.36));\n  box-shadow: var(--op-shadow-surface), var(--op-rim-glow, 0 0 18px rgba(96, 165, 250, 0.36));\n}\n\n#op-prism-dock {\n  position: fixed;\n  top: 52px;\n  right: 14px;\n  width: 360px;\n  max-width: calc(100vw - 28px);\n  max-height: min(640px, calc(100vh - 72px));\n  z-index: 1350;\n  display: flex;\n  flex-direction: column;\n  border-radius: var(--op-radius-xl, 22px);\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.14));\n  background: var(--op-bg-popover, rgba(23, 24, 30, 0.96));\n  color: var(--op-text-primary, #f1f5f9);\n  box-shadow: var(--op-shadow-popover, 0 20px 50px rgba(0, 0, 0, 0.60)), inset 0 1px 0 var(--op-glass-sheen, rgba(255, 255, 255, 0.08));\n  backdrop-filter: blur(var(--op-glass-blur, 18px)) saturate(1.3);\n  -webkit-backdrop-filter: blur(var(--op-glass-blur, 18px)) saturate(1.3);\n  overflow: hidden;\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transform: translateX(20px) scale(0.985);\n  transition:\n    opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 220ms cubic-bezier(0.22, 1, 0.36, 1),\n    visibility 0ms linear 210ms;\n}\n\n#op-prism-dock[data-open=\"1\"] {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transform: translateX(0) scale(1);\n  transition:\n    opacity 210ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),\n    visibility 0ms linear 0ms;\n}\n\n.op-dk-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 16px 10px;\n  border-bottom: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n}\n\n.op-dk-brand {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.op-dk-badge {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: var(--op-accent-soft, rgba(96, 165, 250, 0.15));\n  color: var(--op-accent, #60a5fa);\n}\n\n.op-dk-close {\n  border: 1px solid var(--op-border-default);\n  background: var(--op-bg-pill);\n  color: var(--op-text-secondary);\n  border-radius: 8px;\n  padding: 4px 9px;\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.op-dk-tabs {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 6px;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n}\n\n.op-dk-tab {\n  height: 30px;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--op-text-muted, #94a3b8);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.op-dk-tab[data-active=\"1\"] {\n  background: var(--op-accent-soft, rgba(96, 165, 250, 0.15));\n  border-color: var(--op-accent-border, rgba(96, 165, 250, 0.36));\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-dk-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.op-dk-sec-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--op-text-muted, #94a3b8);\n  margin-bottom: 6px;\n}\n\n.op-dk-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.op-dk-pill {\n  padding: 6px 10px;\n  border-radius: 9px;\n  border: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  background: var(--op-bg-pill, rgba(255, 255, 255, 0.06));\n  color: var(--op-text-secondary, #cbd5e1);\n  font-size: 11px;\n  cursor: pointer;\n  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;\n}\n\n.op-dk-pill[data-active=\"1\"] {\n  border-color: var(--op-accent, #60a5fa);\n  background: var(--op-accent-soft, rgba(96, 165, 250, 0.18));\n  color: var(--op-text-primary, #f1f5f9);\n  font-weight: 600;\n}\n\n.op-dk-toggle-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 8px 10px;\n  border-radius: 10px;\n  border: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  background: var(--op-bg-card, rgba(21, 22, 27, 0.88));\n}\n\n.op-dk-toggle-label {\n  font-size: 12px;\n  color: var(--op-text-primary, #f1f5f9);\n}\n\n.op-dk-switch {\n  min-width: 44px;\n  height: 24px;\n  border-radius: 999px;\n  border: 1px solid var(--op-border-default);\n  background: var(--op-bg-pill);\n  color: var(--op-text-muted);\n  font-size: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.op-dk-switch[data-on=\"1\"] {\n  background: var(--op-accent, #60a5fa);\n  border-color: var(--op-accent, #60a5fa);\n  color: #0b0e14;\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-dk-switch[data-on=\"1\"] {\n  color: #ffffff;\n}\n\n.op-dk-actions {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n\n.op-dk-action-btn {\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--op-accent-border, rgba(96, 165, 250, 0.36));\n  background: var(--op-accent-soft, rgba(96, 165, 250, 0.15));\n  color: var(--op-text-primary, #f1f5f9);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.op-dk-update-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 9px 16px;\n  border-top: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  background: rgba(255, 255, 255, 0.02);\n}\n\n.op-dk-update-info {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.op-dk-update-text {\n  display: block;\n  font-size: 11px;\n  line-height: 1.4;\n  color: var(--op-text-muted, #94a3b8);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.op-dk-update-text.is-available {\n  color: var(--op-accent, #60a5fa);\n  font-weight: 600;\n}\n\n.op-dk-update-text.is-latest,\n.op-dk-update-text.is-done {\n  color: var(--op-status-success, #34d399);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-dk-update-bar {\n  background: rgba(15, 23, 42, 0.025);\n}\n\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-dk-update-text.is-latest,\nbody[data-dsh-obsidian-prism=\"1\"][data-op-effective-theme=\"light\"] .op-dk-update-text.is-done {\n  color: #059669;\n}\n\n.op-dk-update-text.is-error {\n  color: var(--op-status-error, #f87171);\n}\n\n.op-dk-update-btns {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.op-dk-upd-btn {\n  height: 26px;\n  padding: 0 10px;\n  border-radius: 8px;\n  border: 1px solid var(--op-border-default, rgba(255, 255, 255, 0.14));\n  background: var(--op-bg-pill, rgba(255, 255, 255, 0.06));\n  color: var(--op-text-secondary, #cbd5e1);\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;\n}\n\n.op-dk-upd-btn:hover:not(:disabled) {\n  border-color: var(--op-accent-border, rgba(96, 165, 250, 0.42));\n  color: var(--op-text-primary, #f8fafc);\n}\n\n.op-dk-upd-btn.is-primary {\n  border-color: var(--op-accent-border, rgba(96, 165, 250, 0.48));\n  background: var(--op-accent-soft, rgba(96, 165, 250, 0.18));\n  color: var(--op-text-primary, #f8fafc);\n}\n\n.op-dk-upd-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.op-dk-foot {\n  padding: 10px 16px;\n  border-top: 1px solid var(--op-border-subtle, rgba(255, 255, 255, 0.08));\n  font-size: 10px;\n  color: var(--op-text-placeholder, #64748b);\n  display: flex;\n  justify-content: space-between;\n}\n\n.op-dk-credentials {\n  display: grid;\n  gap: 8px;\n  padding-top: 14px;\n  border-top: 1px solid var(--op-border-subtle);\n  font-size: 13px;\n}\n\n.op-dk-credential {\n  padding: 10px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--op-border-default);\n  background: var(--op-bg-pill);\n}\n\n.op-dk-credential summary { cursor: pointer; }\n.op-dk-credential summary span {\n  float: right;\n  color: var(--op-accent);\n  font-size: 11px;\n  line-height: 18px;\n}\n\n.op-dk-credentials small {\n  display: block;\n  font-size: 11px;\n  line-height: 1.6;\n  color: var(--op-text-muted);\n  overflow-wrap: anywhere;\n}\n\n.op-dk-credential small:not(:empty) { margin-top: 8px; }\n.op-dk-credential input {\n  display: block;\n  box-sizing: border-box;\n  width: 100%;\n  padding: 8px 10px;\n  margin: 8px 0;\n  background: var(--op-bg-canvas);\n  color: var(--op-text-primary);\n  border: 1px solid var(--op-border-default);\n  border-radius: 8px;\n  font-size: 12px;\n}\n\n.op-dk-credential input:focus-visible { outline: 2px solid var(--op-accent); }\n.op-dk-credential button:last-child { background: transparent; }\n.op-dk-credential button:disabled { opacity: .5; cursor: default; }\r\n";
    /* === prefs.js === */
    /**
     * 客户端偏好状态与 DOM 属性同步模块。
     * 支持 localStorage 零闪烁首帧恢复、与 Host /dsh-obsidian-prism/prefs 双向同步，
     * 以及实时监听 body[data-ds-dark-theme] 变化以自动求值明暗主题。
     */

    const STORAGE_KEY = 'dsh-obsidian-prism:prefs:v1'
    const PREFS_URL = '/dsh-obsidian-prism/prefs'

    function toHostThemePreference(override) {
      return override === 'dark' || override === 'light' ? override : 'system'
    }

    function fromHostThemePreference(pref) {
      if (pref === 'dark' || pref === 'light') return pref
      return pref === 'system' ? 'auto' : null
    }
    const CLIENT_DEFAULT_PREFS = Object.freeze({
      palette: 'obsidian',
      themeOverride: 'auto',
      accentTone: 'follow',
      cornerStyle: 'soft',
      ambientIntensity: 100,
      darkAura: 'subtle',
      prismRim: true,
      convAura: true,
      homeStudio: true,
      homeRipple: true,
      smoothCaret: true,
      streamFade: true,
      codexFlow: true,
      mascot: 'deepy',
      telemetryPill: true,
      prismModelPicker: true,
      proseFont: 'default',
      codeFont: 'default',
      performanceMode: 'balanced',
      sourceDeepSeek: true,
      sourceAliyun: true,
      sourceKimi: true,
    })

    /** 计算实际生效的明暗主题（dark / light）。 */
    function resolveEffectiveTheme(prefs, body) {
      if (prefs.themeOverride === 'dark') return 'dark'
      if (prefs.themeOverride === 'light') return 'light'
      return body?.hasAttribute?.('data-ds-dark-theme') ? 'dark' : 'light'
    }

    /** 将偏好应用到 body 的 data-op-* 属性上，供 CSS 令牌层与光学模块消费。 */
    function applyPrefsToBody(body, prefs) {
      if (!body) return
      const effective = resolveEffectiveTheme(prefs, body)
      const attrs = {
        'data-op-effective-theme': effective,
        'data-op-palette': String(prefs.palette || 'obsidian'),
        'data-op-accent': String(prefs.accentTone || 'follow'),
        'data-op-corner': String(prefs.cornerStyle || 'soft'),
        'data-op-ambient': String(prefs.ambientIntensity ?? 100),
        'data-op-dark-aura': String(prefs.darkAura || 'subtle'),
        'data-op-perf': String(prefs.performanceMode || 'balanced'),
        'data-op-codex-flow': prefs.codexFlow ? '1' : '0',
        'data-op-stream-fade': prefs.streamFade ? '1' : '0',
        'data-op-telemetry-pill': prefs.telemetryPill ? '1' : '0',
        'data-op-prose-font': String(prefs.proseFont || 'default'),
        'data-op-code-font': String(prefs.codeFont || 'default'),
      }
      for (const [k, v] of Object.entries(attrs)) {
        if (body.getAttribute(k) !== v) body.setAttribute(k, v)
      }
    }

    /** 清理 body 上由插件写入的全部 data-op-* 属性。 */
    function clearPrefsFromBody(body) {
      if (!body) return
      const keys = [
        'data-op-effective-theme',
        'data-op-palette',
        'data-op-accent',
        'data-op-corner',
        'data-op-ambient',
        'data-op-dark-aura',
        'data-op-perf',
        'data-op-codex-flow',
        'data-op-stream-fade',
        'data-op-telemetry-pill',
        'data-op-prose-font',
        'data-op-code-font',
      ]
      for (const k of keys) body.removeAttribute(k)
    }

    /** 创建客户端偏好控制器，带事件订阅与后端持久化。 */
    function createPrefsController(doc, options = {}) {
      const fetchImpl = options.fetchImpl || (typeof fetch === 'function' ? fetch : null)
      const storage = options.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null)
      const listeners = new Set()
      const { ctx } = options
      let hostTheme = null
      let injection = null
      let unbindTheme = null
      let pendingThemes = 0
      let revision = 0
      let disposed = false
      let state = { ...CLIENT_DEFAULT_PREFS }

      // 1. 首帧先从 localStorage 同步读取，避免闪烁
      try {
        const cached = storage?.getItem?.(STORAGE_KEY)
        if (cached) state = { ...state, ...JSON.parse(cached) }
      } catch { /* 忽略损坏缓存 */ }

      function persistLocal(next) {
        try { storage?.setItem?.(STORAGE_KEY, JSON.stringify(next)) } catch { /* 忽略配额错误 */ }
      }

      function emit() {
        applyPrefsToBody(doc.body, state)
        const snap = { ...state }
        for (const fn of listeners) {
          try { fn(snap) } catch { /* 隔离订阅者异常 */ }
        }
      }

      function get() {
        return { ...state }
      }

      function subscribe(fn) {
        listeners.add(fn)
        return () => listeners.delete(fn)
      }

      async function hydrateFromHost() {
        if (!fetchImpl) return get()
        const startRevision = revision
        try {
          const res = await fetchImpl(PREFS_URL, { cache: 'no-store' })
          if (!res?.ok) return get()
          const json = await res.json()
          if (!disposed && json?.ok && json.prefs && typeof json.prefs === 'object') {
            const themeOverride = revision !== startRevision || pendingThemes
              ? state.themeOverride : readLiveTheme() ?? json.prefs.themeOverride ?? 'auto'
            state = { ...CLIENT_DEFAULT_PREFS, ...json.prefs, themeOverride }
            persistLocal(state)
            emit()
          }
        } catch { /* 网络暂不可用时保留本地值 */ }
        return get()
      }

      async function putPrefs(patch) {
        if (!fetchImpl) return
        try {
          const res = await fetchImpl(PREFS_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patch),
          })
          if (res?.ok) {
            const json = await res.json()
            if (json?.ok) return json.prefs
          }
        } catch { /* 保持乐观更新 */ }
      }

      async function update(patch) {
        if (disposed || !patch || typeof patch !== 'object') return get()
        const changesTheme = ['auto', 'dark', 'light'].includes(patch.themeOverride)
        if (!changesTheme && 'themeOverride' in patch) {
          patch = { ...patch }
          delete patch.themeOverride
        }
        const currentRevision = ++revision
        if (changesTheme) pendingThemes++
        try {
          state = { ...state, ...patch }
          persistLocal(state)
          emit()
          if (changesTheme) {
            try {
              hostTheme?.setTheme?.(toHostThemePreference(patch.themeOverride))
            } catch { /* 由 Host 设置接口兜底 */ }
          }
          const prefs = await putPrefs(patch)
          if (!disposed && prefs && revision === currentRevision) {
            state = { ...CLIENT_DEFAULT_PREFS, ...prefs, themeOverride: state.themeOverride }
            persistLocal(state)
            emit()
          }
        } finally {
          if (changesTheme) pendingThemes--
        }
        return get()
      }

      function readLiveTheme() {
        try {
          const override = fromHostThemePreference(hostTheme?.getTheme?.()?.preference)
          if (override) return override
        } catch { /* 主题服务尚未就绪 */ }
        return fromHostThemePreference(doc.documentElement?.getAttribute?.('data-ds-theme-source'))
      }

      function refreshSystemTheme() {
        if (state.themeOverride !== 'auto') return
        if (doc.body?.getAttribute?.('data-op-effective-theme') !== resolveEffectiveTheme(state, doc.body)) emit()
      }

      function acceptTheme(next, save) {
        if (disposed || !next) return
        if (next === state.themeOverride) {
          refreshSystemTheme()
          return
        }
        revision++
        state.themeOverride = next
        persistLocal(state)
        emit()
        // 反向同步只保存插件副本，不再触发宿主设置或消费旧响应。
        if (save) void putPrefs({ themeOverride: next, syncHost: false })
      }

      function bindTheme(scope) {
        if (disposed) return
        unbindTheme?.()
        hostTheme = scope?.get?.('theme') ?? scope?.theme
        if (!pendingThemes) acceptTheme(readLiveTheme(), false)
        const events = typeof scope?.on === 'function' ? scope : ctx
        const off = events?.on?.('theme/change', snapshot => {
          acceptTheme(fromHostThemePreference(snapshot?.preference), true)
        })
        const cleanup = () => {
          if (unbindTheme !== cleanup) return
          unbindTheme = null
          hostTheme = null
          if (typeof off === 'function') off()
        }
        unbindTheme = cleanup
        scope?.effect?.(() => cleanup)
      }

      try {
        if (typeof ctx?.inject === 'function') injection = ctx.inject(['theme'], bindTheme)
        else if (ctx) bindTheme(ctx)
      } catch { /* 旧版宿主可通过 DOM 同步 */ }
      if (!hostTheme) acceptTheme(readLiveTheme(), false)

      // 监听宿主 body[data-ds-dark-theme] 变化
      let observer = null
      const MO = doc?.defaultView?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
      if (MO && (doc?.body || doc?.documentElement)) {
        observer = new MO(records => {
          if (disposed) return
          const sourceChanged = !records || records.some(record => record.attributeName === 'data-ds-theme-source')
          if (!pendingThemes && doc.documentElement && sourceChanged) {
            acceptTheme(fromHostThemePreference(doc.documentElement.getAttribute?.('data-ds-theme-source')), true)
          }
          refreshSystemTheme()
        })
        try {
          if (doc.body) observer.observe(doc.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
          if (doc.documentElement) observer.observe(doc.documentElement, { attributes: true, attributeFilter: ['data-ds-theme-source'] })
        } catch { /* 保留已成功注册的监听 */ }
      }

      emit()

      function dispose() {
        if (disposed) return
        disposed = true
        observer?.disconnect?.()
        observer = null
        unbindTheme?.()
        if (typeof injection === 'function') injection()
        else injection?.dispose?.()
        listeners.clear()
        clearPrefsFromBody(doc?.body)
      }

      return { get, update, subscribe, hydrateFromHost, dispose }
    }

    /* === telemetry-ui.js === */
    /**
     * 左下角三源合一余额与今日 Token 遥测胶囊 & 悬停淡入淡出浮层。
     * - 左下角纯粹专注「余额 + 今日 Token」，不混入上下文试管
     * - 上下文实体玻璃试管由 context-vial.js 挂载在输入框正下方原生百分比处
     */

    const TELEMETRY_URL = '/dsh-obsidian-prism/telemetry'

    /** 将 Token 数格式化为易读短文本（如 42.8K / 1.24M）。 */
    function formatCompactTokens(n) {
      const v = Number(n)
      if (!Number.isFinite(v) || v <= 0) return '0'
      if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`
      if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`
      return String(Math.round(v))
    }

    /** 格式化人民币金额显示。 */
    function formatCny(val) {
      if (val === null || val === undefined || val === '') return '—'
      const n = Number(val)
      return Number.isFinite(n) ? `¥${n.toFixed(2)}` : '—'
    }

    /** 读取当前页面活跃会话 ID（传给后端用于按需附带 contextWindow 元信息）。 */
    function readActiveSessionId(doc) {
      return doc.querySelector?.('[data-conversation-content][data-conversation-session]')
        ?.getAttribute?.('data-conversation-session') || ''
    }
    function resolveProviderBalanceKey(providerId, snapshot) {
      const id = String(providerId || '').toLowerCase()
      const mapped = snapshot?.providerSources?.[id]
      if (mapped === 'aliyun' || mapped === 'kimi' || mapped === 'deepseek') return mapped
      if (/(?:aliyun|alicloud|alibaba|qwen|qianwen|bailian|dashscope|tongyi|modelstudio|(?:^|[_-\s])ali(?:[_-\s]|$)|阿里|百炼|千问|通义)/.test(id)) return 'aliyun'
      if (/(?:kimi|moonshot|月之暗面)/.test(id)) return 'kimi'
      if (/(?:deepseek|深度求索)/.test(id)) return 'deepseek'
      return null
    }

    /** 读取当前对话输入框所选模型的 Provider ID，并映射到对应的单一余额来源。 */
    function resolveActiveBalanceSource(doc, snapshot) {
      const modelEl = doc?.querySelector?.('[data-composer-card] [data-provider-id][data-model-id]')
        || doc?.querySelector?.('[data-provider-id][data-model-id]')
      const providerId = String(
        modelEl?.getAttribute?.('data-provider-id')
        || snapshot?.context?.provider
        || ''
      ).toLowerCase()

      const key = resolveProviderBalanceKey(providerId, snapshot)
      if (!key) return { key: 'all', label: '', item: null, providerId }
      const label = { aliyun: '阿里云', kimi: 'Kimi', deepseek: 'DS' }[key]
      return { key, label, item: snapshot?.sources?.[key] || null, providerId }
    }

    /**
     * 挂载左下角三源余额与今日 Token 胶囊。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     * @param {{fetchImpl?: Function}} [options]
     */
    function mountTelemetryUi(doc, prefsCtrl, options = {}) {
      const fetchImpl = options.fetchImpl ?? (typeof fetch === 'function' ? fetch : null)
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const subscribers = new Set()

      let snapshot = null
      let lastSourceKey = ''
      let pending = false
      let refreshQueued = false
      let isOpen = false
      let pinned = false
      let hoverTimer = null
      let pollTimer = null
      let disposed = false

      const capsule = doc.createElement('button')
      capsule.id = 'op-telemetry-capsule'
      capsule.type = 'button'
      capsule.setAttribute('aria-expanded', 'false')
      capsule.setAttribute('aria-controls', 'op-telemetry-popover')
      capsule.setAttribute('title', '余额与今日 Token（悬停预览，点击固定）')

      const popover = doc.createElement('section')
      popover.id = 'op-telemetry-popover'
      popover.setAttribute('data-open', '0')
      popover.setAttribute('aria-hidden', 'true')

      doc.body.appendChild(capsule)
      doc.body.appendChild(popover)

      /** 定位侧栏底部 footArea（账号设置行的直接父容器），实现原生整行嵌入。 */
      function findSidebarFootAnchor() {
        const settingsSlot = doc.querySelector?.('[data-slot="sidebar.settings"]')
        const settingsArea = settingsSlot?.parentNode
        const footArea = settingsArea?.parentNode
        if (footArea && footArea !== doc.body && settingsArea) {
          return { parent: footArea, before: settingsArea }
        }
        const accBtn = doc.querySelector?.('button[data-collapsed]')
        if (accBtn) {
          let cur = accBtn.parentNode
          for (let i = 0; i < 4 && cur && cur.parentNode && cur.parentNode !== doc.body; i += 1) {
            if (cur.parentNode.children?.length >= 2) {
              return { parent: cur.parentNode, before: cur }
            }
            cur = cur.parentNode
          }
        }
        return null
      }

      function syncSidebarDock() {
        if (disposed) return
        const anchor = findSidebarFootAnchor()
        if (anchor) {
          if (capsule.parentNode !== anchor.parent || capsule.nextSibling !== anchor.before) {
            anchor.parent.insertBefore(capsule, anchor.before)
          }
          capsule.setAttribute('data-op-docked', 'sidebar')
          const collapsedBtn = doc.querySelector?.('button[data-collapsed="true"]')
          const parentW = typeof anchor.parent.getBoundingClientRect === 'function'
            ? anchor.parent.getBoundingClientRect().width
            : 240
          const isCollapsed = Boolean(collapsedBtn) || (parentW > 0 && parentW < 100)
          if (isCollapsed) capsule.setAttribute('data-op-collapsed', '1')
          else capsule.removeAttribute('data-op-collapsed')
        } else {
          capsule.removeAttribute('data-op-docked')
          capsule.removeAttribute('data-op-collapsed')
          if (capsule.parentNode !== doc.body) doc.body.appendChild(capsule)
        }
      }

      function el(tag, cls, text) {
        const node = doc.createElement(tag)
        if (cls) node.className = cls
        if (text !== undefined) node.textContent = text
        return node
      }

      function safeClearTimer() {
        if (hoverTimer && typeof clearTimeout === 'function') clearTimeout(hoverTimer)
        hoverTimer = null
      }

      function renderBalanceRow(sourceKey, name, item, subDetail, isCurrent = false) {
        const row = el('div', isCurrent ? 'op-bal-row is-current' : 'op-bal-row')
        row.setAttribute('data-source', sourceKey)
        const ready = item && (item.status === 'ready' || item.status === 'partial')

        const left = el('span', 'op-bal-left')
        left.appendChild(el('span', 'op-bal-src-dot'))
        left.appendChild(el('span', 'op-bal-name', name))
        if (isCurrent) left.appendChild(el('span', 'op-bal-cur-tag', '当前'))
        row.appendChild(left)

        const numEl = el('span', 'op-bal-num')
        if (!item || item.status === 'disabled') {
          numEl.className = 'op-bal-num is-muted'
          numEl.textContent = '已关'
        } else if (item.status === 'unconfigured') {
          numEl.className = 'op-bal-num is-muted'
          numEl.textContent = '未配'
        } else if (ready) {
          const detail = subDetail(item)
          if (detail) numEl.appendChild(el('small', 'op-bal-sub', detail))
          const valSpan = el('span', item.stale || item.status === 'partial' ? 'op-bal-val is-warn' : 'op-bal-val', formatCny(item.total) + (item.stale ? ' *' : ''))
          numEl.appendChild(valSpan)
        } else {
          numEl.className = 'op-bal-num is-warn'
          numEl.textContent = '失败'
        }
        row.appendChild(numEl)
        return row
      }

      function render() {
        const activeSrc = resolveActiveBalanceSource(doc, snapshot)
        lastSourceKey = `${activeSrc.key}:${activeSrc.providerId || ''}`
        const prefs = prefsCtrl.get()
        const visible = prefs.telemetryPill !== false
        const isDocked = capsule.getAttribute('data-op-docked') === 'sidebar'
        capsule.style.display = visible ? (isDocked ? 'flex' : 'inline-flex') : 'none'
        if (!visible) {
          setPopoverOpen(false)
          return
        }

        const totalStr = snapshot?.summary?.totalCny ? formatCny(snapshot.summary.totalCny) : (pending ? '…' : '¥—')
        const todayTotal = snapshot?.usage?.today?.total || 0

        // 1. 左侧栏原生整行：仅显示当前对话所选模型来源的单一剩余余额（未知来源时回退总余额）
        let displayMoney = totalStr
        if (activeSrc.key !== 'all') {
          const it = activeSrc.item
          const ok = it && (it.status === 'ready' || it.status === 'partial')
          if (ok) displayMoney = formatCny(it.total) + (it.stale ? '*' : '')
          else if (pending || !snapshot) displayMoney = '…'
          else if (it?.status === 'disabled') displayMoney = '已关'
          else if (it?.status === 'unconfigured') displayMoney = '未配'
          else displayMoney = '¥—'
        }

        capsule.setAttribute('data-active-source', activeSrc.key)
        capsule.setAttribute(
          'title',
          activeSrc.label
            ? `当前来源：${activeSrc.label} ${displayMoney}（悬停查看全部余额，点击固定）`
            : activeSrc.key === 'all' && activeSrc.providerId
              ? `余额与今日 Token · 当前渠道 ${activeSrc.providerId} 未归属已知余额源，显示汇总余额（悬停预览，点击固定）`
              : '余额与今日 Token（悬停预览，点击固定）'
        )

        capsule.replaceChildren()
        const leftGroup = el('span', 'op-bar-left')
        leftGroup.appendChild(el('span', 'op-bar-orb'))
        if (activeSrc.label) leftGroup.appendChild(el('span', 'op-bar-src', activeSrc.label))
        leftGroup.appendChild(el('span', 'op-bar-money', displayMoney))
        capsule.appendChild(leftGroup)
        capsule.appendChild(el('span', 'op-bar-tokens', `${formatCompactTokens(todayTotal)} tok`))

        // 2. 左下角悬停淡入淡出浮层（纯粹三源余额与今日 Token）
        popover.replaceChildren()
        const inner = el('div', 'op-bal-card')

        const head = el('div', 'op-vm-head')
        const titleWrap = el('span', 'op-bal-title-wrap', '余额')
        head.appendChild(titleWrap)

        const refreshBtn = el('button', 'op-vm-icon-btn')
        refreshBtn.type = 'button'
        refreshBtn.disabled = pending
        refreshBtn.setAttribute('title', '刷新余额与今日用量')
        refreshBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M13.5 8a5.5 5.5 0 1 1-1.4-3.7"/><path d="M13.5 2.5v2.8h-2.8"/></svg>'
        refreshBtn.addEventListener('click', (ev) => {
          ev.stopPropagation()
          refresh(true)
        })
        head.appendChild(refreshBtn)
        inner.appendChild(head)

        inner.appendChild(el('div', 'op-bal-big-total', totalStr))

        const s = snapshot?.sources || {}
        const rowsWrap = el('div', 'op-bal-rows')
        const channelSpecs = [
          ['deepseek', 'DeepSeek', s.deepseek, (it) => (Number(it.granted) > 0 ? `赠 ${formatCny(it.granted)}` : '')],
          ['aliyun', '阿里云', s.aliyun, (it) => (it.coupons?.activeCount ? `含${it.coupons.activeCount}券` : '')],
          ['kimi', 'Kimi', s.kimi, (it) => (Number(it.voucher) > 0 ? `券 ${formatCny(it.voucher)}` : '')],
        ]
        let visibleCount = 0
        for (const [key, label, item, detailFn] of channelSpecs) {
          if (item?.status === 'disabled') continue
          rowsWrap.appendChild(renderBalanceRow(key, label, item, detailFn, activeSrc.key === key))
          visibleCount += 1
        }
        if (visibleCount === 0) {
          rowsWrap.appendChild(el('div', 'op-bal-row', '未启用任何余额渠道（可在控制中心开启）'))
        }
        inner.appendChild(rowsWrap)

        const u = snapshot?.usage?.today || { input: 0, cacheRead: 0, output: 0, total: 0, turns: 0 }
        const avgDenom = (u.input || 0) + (u.cacheRead || 0)
        const cachePct = avgDenom > 0 ? `${((u.cacheRead / avgDenom) * 100).toFixed(1)}%` : '—'

        const usageCard = el('div', 'op-cache-card')
        const usageHead = el('div', 'op-cache-label')
        usageHead.appendChild(el('span', '', '今日 Token 消耗'))
        usageHead.appendChild(el('span', '', `${u.turns || 0} 次回复 · 缓存 ${cachePct}`))
        usageCard.appendChild(usageHead)

        const usageVal = el('div')
        usageVal.appendChild(el('span', 'op-cache-val', `${formatCompactTokens(u.total)} tok`))
        usageVal.appendChild(el('span', 'op-cache-avg', `输入 ${formatCompactTokens(u.input)} · 缓存 ${formatCompactTokens(u.cacheRead)} · 输出 ${formatCompactTokens(u.output)}`))
        usageCard.appendChild(usageVal)
        inner.appendChild(usageCard)

        const foot = el('div', 'op-vm-foot')
        const ts = snapshot?.generatedAt ? new Date(snapshot.generatedAt).toLocaleTimeString() : '等待同步'
        foot.appendChild(el('span', '', `同步于 ${ts}`))
        foot.appendChild(el('span', '', pinned ? '已固定 · Esc 淡出' : '悬停预览 · 点击固定'))
        inner.appendChild(foot)

        popover.appendChild(inner)
      }

      function setPopoverOpen(open) {
        isOpen = !!open
        popover.setAttribute('data-open', isOpen ? '1' : '0')
        popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
        capsule.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
      }

      function showPopover() {
        safeClearTimer()
        if (!isOpen) {
          setPopoverOpen(true)
          render()
        }
      }

      function hidePopover() {
        safeClearTimer()
        pinned = false
        if (isOpen) setPopoverOpen(false)
      }

      async function refresh(force = false) {
        if (disposed || !fetchImpl) return snapshot
        if (pending) {
          if (force) refreshQueued = true
          return snapshot
        }
        if (doc.hidden && !force) return snapshot
        pending = true
        render()
        try {
          const sessionId = readActiveSessionId(doc)
          const qs = []
          if (force) qs.push('refresh=1')
          if (sessionId) qs.push(`sessionId=${encodeURIComponent(sessionId)}`)
          const url = qs.length ? `${TELEMETRY_URL}?${qs.join('&')}` : TELEMETRY_URL
          const res = await fetchImpl(url, { cache: 'no-store' })
          if (res?.ok) {
            const json = await res.json()
            if (json?.ok && !refreshQueued) {
              snapshot = json
              for (const fn of subscribers) {
                try { fn(snapshot) } catch { /* 隔离订阅异常 */ }
              }
            }
          }
        } catch { /* 保留上次快照 */ }
        finally {
          pending = false
          if (refreshQueued) {
            refreshQueued = false
            void refresh(true)
          } else if (!disposed) render()
        }
        return snapshot
      }

      function syncCapsuleAnchor() {
        syncSidebarDock()
        if (!win?.innerHeight) return
        const isDocked = capsule.getAttribute('data-op-docked') === 'sidebar'
        if (isDocked && typeof capsule.getBoundingClientRect === 'function') {
          const r = capsule.getBoundingClientRect()
          if (r && r.height > 0) {
            const leftPx = Math.max(10, Math.round(r.left))
            const bottomPx = Math.max(16, Math.round(win.innerHeight - r.top + 8))
            popover.style.left = `${leftPx}px`
            popover.style.bottom = `${bottomPx}px`
          }
          capsule.style.bottom = ''
          return
        }
        const footerNodes = doc.querySelectorAll?.('button[data-collapsed], [data-slot="sidebar.settings"], [data-slot="sidebar.footer.action"]') || []
        let minTop = null
        for (const node of footerNodes) {
          if (typeof node.getBoundingClientRect !== 'function') continue
          const r = node.getBoundingClientRect()
          if (!r || r.height < 16 || r.width < 16) continue
          if (r.left < 320 && r.bottom >= win.innerHeight - 180) {
            if (minTop === null || r.top < minTop) minTop = r.top
          }
        }
        const bottomPx = minTop !== null
          ? Math.max(66, Math.min(200, Math.round(win.innerHeight - minTop + 10)))
          : 66
        capsule.style.bottom = `${bottomPx}px`
        popover.style.left = '12px'
        popover.style.bottom = `${bottomPx + 40}px`
      }

      const onEnter = () => {
        syncCapsuleAnchor()
        showPopover()
      }
      const onLeave = () => {
        safeClearTimer()
        if (!pinned && typeof setTimeout === 'function') {
          hoverTimer = setTimeout(hidePopover, 200)
        }
      }
      const onClick = () => {
        syncCapsuleAnchor()
        if (pinned) {
          hidePopover()
        } else {
          pinned = true
          showPopover()
          refresh(true)
        }
      }
      const onDocDown = (ev) => {
        if (!isOpen) return
        if (!popover.contains(ev.target) && !capsule.contains(ev.target)) hidePopover()
      }
      const onKeyDown = (ev) => {
        if (ev.key === 'Escape' && isOpen) hidePopover()
      }
      const onVisChange = () => {
        if (!doc.hidden) {
          syncCapsuleAnchor()
          refresh(false)
        }
      }
      const onResize = () => syncCapsuleAnchor()

      capsule.addEventListener('pointerenter', onEnter)
      capsule.addEventListener('pointerleave', onLeave)
      capsule.addEventListener('click', onClick)
      popover.addEventListener('pointerenter', () => safeClearTimer())
      popover.addEventListener('pointerleave', onLeave)
      doc.addEventListener?.('pointerdown', onDocDown, true)
      doc.addEventListener?.('keydown', onKeyDown)
      doc.addEventListener?.('visibilitychange', onVisChange)
      win?.addEventListener?.('resize', onResize, { passive: true })

      const unsubPrefs = prefsCtrl.subscribe(() => {
        syncSidebarDock()
        render()
      })
      const MO = win?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
      let dockObserver = null
      if (MO && doc.body) {
        dockObserver = new MO(() => {
          if (disposed) return
          if (!capsule.isConnected) {
            syncCapsuleAnchor()
            render()
            return
          }
          syncSidebarDock()
          const cur = resolveActiveBalanceSource(doc, snapshot)
          if (`${cur.key}:${cur.providerId || ''}` !== lastSourceKey) render()
        })
        try {
          dockObserver.observe(doc.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-provider-id', 'data-model-id'],
          })
        } catch { dockObserver = null }
      }
      syncCapsuleAnchor()
      render()
      refresh(false)

      if (win?.setInterval) {
        pollTimer = win.setInterval(() => {
          if (!doc.hidden) {
            syncCapsuleAnchor()
            refresh(false)
          }
        }, 25_000)
      }

      function open() {
        pinned = true
        showPopover()
        refresh(true)
      }

      function getSnapshot() {
        return snapshot
      }

      function subscribe(fn) {
        subscribers.add(fn)
        return () => subscribers.delete(fn)
      }

      function dispose() {
        if (disposed) return
        disposed = true
        safeClearTimer()
        if (pollTimer && win?.clearInterval) win.clearInterval(pollTimer)
        dockObserver?.disconnect?.()
        unsubPrefs()
        doc.removeEventListener?.('pointerdown', onDocDown, true)
        doc.removeEventListener?.('keydown', onKeyDown)
        doc.removeEventListener?.('visibilitychange', onVisChange)
        win?.removeEventListener?.('resize', onResize)
        capsule.remove()
        popover.remove()
        subscribers.clear()
      }

      return { open, refresh, getSnapshot, subscribe, dispose }
    }

    /* === home-studio.js === */
    /**
     * Obsidian Prism 首页 Studio 统计仪表盘（Home Studio Panel）。
     * 挂载于 dsh 新对话首页（[data-phase="hero"]）标题正下方、工作区选择栏与输入框上方：
     * - 概览：6 格 KPI + 182 天蓝紫热力图（悬停每日明细）+ 60+ 本名著 Token 趣味换算 + 双栏展开实时三源余额
     * - 模型：30 天 / 7 天每日模型堆叠柱状图 + 平滑贝塞尔趋势折线 + 点击任意模型聚焦高亮
     * - 三源余额：DeepSeek 官方 / 阿里云 BSS / Kimi 实时余额、占比条与今日各渠道 Token 消耗
     * 离开首页自动卸载，零残留、零后台轮询耗电。
     */

    const HS_STATS_URL = '/dsh-obsidian-prism/studio-stats'
    const HS_EXPAND_STORAGE_KEY = 'dsh-obsidian-prism:home-expanded:v1'
    const HS_METRIC_STORAGE_KEY = 'dsh-obsidian-prism:home-metric:v1'
    const HS_RANGES = Object.freeze([
      { id: 'all', days: 0, label: '全部' },
      { id: '30d', days: 30, label: '30 天' },
      { id: '7d', days: 7, label: '7 天' },
    ])

    /** 经典名著 Token 体量对照库（节选自原版 Obsidian Prism usage-core）。 */
    const HS_BOOKS = [
      ['道德经', 7607],
      ['变形记', 27557],
      ['爱丽丝漫游奇境', 37248],
      ['动物农场', 39000],
      ['时间机器', 42817],
      ['绿野仙踪', 51004],
      ['浮士德', 53930],
      ['了不起的盖茨比', 65763],
      ['君主论', 66670],
      ['安徒生童话', 73931],
      ['世界大战', 80168],
      ['沉思录', 96973],
      ['弗兰肯斯坦', 97886],
      ['哈利·波特与魔法石', 100000],
      ['活着', 115000],
      ['霍比特人', 123000],
      ['一九八四', 136278],
      ['福尔摩斯冒险史', 138725],
      ['瓦尔登湖', 152659],
      ['神曲', 157765],
      ['傲慢与偏见', 171701],
      ['双城记', 187333],
      ['三体', 202000],
      ['简·爱', 256179],
      ['理想国', 279539],
      ['罪与罚', 285009],
      ['白鲸', 306522],
      ['三体Ⅱ·黑暗森林', 307000],
      ['三体Ⅲ·死神永生', 336000],
      ['安娜·卡列尼娜', 481659],
      ['卡拉马佐夫兄弟', 487590],
      ['堂吉诃德', 574243],
      ['魔戒', 625000],
      ['三国演义', 638009],
      ['基督山伯爵', 651128],
      ['战争与和平', 769001],
      ['西游记', 783200],
      ['悲惨世界', 801791],
      ['红楼梦', 903956],
      ['水浒传', 958242],
      ['平凡的世界', 998000],
      ['《哈利·波特》全集', 1409000],
      ['追忆似水年华', 1647000],
    ].map(([title, tokens]) => ({
      title: title.startsWith('《') ? title : `《${title}》`,
      tokens,
    }))

    /** 按模型厂商分配深/浅双套高区分度图表色板。 */
    const HS_CAMP_COLORS = {
      deepseek: [
        ['#4F8BFF', '#2563EB'],
        ['#818CF8', '#4F46E5'],
        ['#60A5FA', '#1D4ED8'],
        ['#A78BFA', '#7C3AED'],
      ],
      kimi: [
        ['#22D3EE', '#0891B2'],
        ['#2DD4BF', '#0D9488'],
        ['#34D399', '#059669'],
        ['#38BDF8', '#0284C7'],
      ],
      qwen: [
        ['#F59E0B', '#D97706'],
        ['#FB923C', '#EA580C'],
        ['#F472B6', '#DB2777'],
        ['#FBBF24', '#B45309'],
      ],
      other: [
        ['#C084FC', '#9333EA'],
        ['#4ADE80', '#16A34A'],
        ['#FB7185', '#E11D48'],
        ['#94A3B8', '#475569'],
      ],
    }

    function hsNum(v) {
      const n = Number(v)
      return Number.isFinite(n) && n >= 0 ? n : 0
    }

    function hsPad2(v) {
      return v < 10 ? `0${v}` : String(v)
    }

    function hsDayKey(date) {
      const d = date instanceof Date ? date : new Date(date)
      return `${d.getFullYear()}-${hsPad2(d.getMonth() + 1)}-${hsPad2(d.getDate())}`
    }

    function hsRangeStartKey(days, nowDate) {
      if (!days || days <= 0) return null
      const d = nowDate ? new Date(nowDate.getTime()) : new Date()
      d.setHours(0, 0, 0, 0)
      d.setDate(d.getDate() - days + 1)
      return hsDayKey(d)
    }

    function hsFmtCount(n) {
      return String(Math.round(hsNum(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    }

    function hsFmtTokens(n) {
      const v = hsNum(n)
      if (v >= 1e9) return `${(v / 1e9).toFixed(1)}B`
      if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`
      if (v >= 1e3) return `${(v / 1e3).toFixed(1)}k`
      return String(Math.round(v))
    }

    function hsFmtShortDate(dayKey) {
      const parts = String(dayKey || '').split('-')
      if (parts.length !== 3) return String(dayKey || '')
      return `${Number(parts[1])}月${Number(parts[2])}日`
    }

    function hsFormatModelDisplay(rawModel, rawProvider = '') {
      const m = String(rawModel || '').trim()
      if (!m) return 'Unknown'
      const lower = m.toLowerCase()
      if (rawProvider && lower === 'unknown') return String(rawProvider)
      if (lower.startsWith('deepseek-')) {
        const rest = m.slice('deepseek-'.length).split('-').filter(Boolean).map((seg) => {
          if (/^v\d/i.test(seg)) return seg.toUpperCase()
          if (/^\d+$/.test(seg)) return seg
          return seg[0].toUpperCase() + seg.slice(1).toLowerCase()
        })
        return `DeepSeek ${rest.join(' ')}`
      }
      if (lower.startsWith('kimi-')) {
        return m
          .split('-')
          .filter(Boolean)
          .map((s) => (/^k\d/i.test(s) ? s.toUpperCase() : s[0].toUpperCase() + s.slice(1)))
          .join(' ')
      }
      if (lower.startsWith('glm-')) return `GLM-${m.slice(4)}`
      if (lower.startsWith('qwen')) {
        return m
          .split('-')
          .filter(Boolean)
          .map((s) => (s.toLowerCase().startsWith('qwen') ? 'Qwen' + s.slice(4) : s[0].toUpperCase() + s.slice(1)))
          .join(' ')
      }
      return m
    }

    function hsModelCamp(name) {
      const s = String(name || '').toLowerCase()
      if (/deepseek/.test(s)) return 'deepseek'
      if (/kimi|moonshot/.test(s)) return 'kimi'
      if (/qwen|aliyun|bailian|dashscope/.test(s)) return 'qwen'
      return 'other'
    }

    /** 为模型列表分配高区分度颜色映射。 */
    function resolveStudioModelColors(modelNames) {
      const used = new Set()
      const out = {}
      const fallbackPool = [
        ...HS_CAMP_COLORS.deepseek,
        ...HS_CAMP_COLORS.kimi,
        ...HS_CAMP_COLORS.qwen,
        ...HS_CAMP_COLORS.other,
      ]
      const uniq = [...new Set((modelNames || []).filter(Boolean))]
      for (let i = 0; i < uniq.length; i += 1) {
        const id = uniq[i]
        const camp = hsModelCamp(id)
        const candidates = [...(HS_CAMP_COLORS[camp] || []), ...fallbackPool]
        let pair = candidates.find((p) => !used.has(p[0]))
        if (!pair) pair = fallbackPool[i % fallbackPool.length]
        used.add(pair[0])
        out[id] = { dark: pair[0], light: pair[1] }
      }
      return out
    }

    /** 构造 26 周（约 182 天）按列对齐周日的活动热力图网格。 */
    function buildHeatGrid(dayTotalsMap, dayCallsMap = {}, nowDate = new Date()) {
      const today = new Date(nowDate.getTime())
      today.setHours(0, 0, 0, 0)
      const start = new Date(today)
      start.setDate(start.getDate() - 181)
      start.setDate(start.getDate() - start.getDay())

      const cells = []
      let peak = 0
      for (const cur = new Date(start); cur <= today; cur.setDate(cur.getDate() + 1)) {
        const key = hsDayKey(cur)
        const tokens = hsNum(dayTotalsMap?.[key])
        const calls = hsNum(dayCallsMap?.[key])
        if (tokens > peak) peak = tokens
        cells.push({ date: key, tokens, calls, level: 0 })
      }
      for (const cell of cells) {
        if (cell.tokens > 0 && peak > 0) {
          cell.level = Math.max(1, Math.min(5, Math.ceil((cell.tokens / peak) * 5)))
        }
      }
      return { cells, peak }
    }

    /**
     * 将后端返回的会话级记录按项目、统计口径与时间范围即时聚合。
     * @param {Array<object>} records 后端 /dsh-obsidian-prism/studio-stats 的 records 数组。
     * @param {{rangeId?: string, workspace?: string, metricMode?: 'all'|'billable', bookPick?: number, nowDate?: Date}} [opts]
     */
    function aggregateStudioRollup(records, opts = {}) {
      const list = Array.isArray(records) ? records : []
      const nowDate = opts.nowDate instanceof Date ? opts.nowDate : new Date()
      const rangeObj = HS_RANGES.find((r) => r.id === opts.rangeId) || HS_RANGES[0]
      const startKey = hsRangeStartKey(rangeObj.days, nowDate)
      const inRange = (dk) => !startKey || dk >= startKey
      const wsFilter = opts.workspace && opts.workspace !== 'all' ? String(opts.workspace) : ''
      const metricMode = opts.metricMode === 'billable' ? 'billable' : 'all'

      const pickTok = (bucket) => {
        if (!bucket) return 0
        if (metricMode !== 'billable') return hsNum(bucket.total)
        return Math.max(0, hsNum(bucket.input) + hsNum(bucket.cacheWrite) + hsNum(bucket.output))
      }

      let totalTokens = 0
      let mainTokens = 0
      let subagentTokens = 0
      let totalCalls = 0
      let totalInput = 0
      let totalCacheRead = 0
      let mainSessions = 0
      let subagentSessions = 0
      const activeDays = new Set()
      const dayTotals = {}
      const dayCalls = {}
      const dayModels = {}
      const modelMap = {}
      const wsMap = {}

      for (let i = 0; i < list.length; i += 1) {
        const rec = list[i]
        if (!rec?.days || typeof rec.days !== 'object') continue
        const wsName = String(rec.workspace || '默认工作区')
        const isSub = Boolean(rec.subagent)
        const wsEntry = wsMap[wsName] || (wsMap[wsName] = { id: wsName, tokens: 0, sessions: 0 })

        let hitSession = false
        let hitWs = false
        const matchWs = !wsFilter || wsName === wsFilter

        for (const [dk, day] of Object.entries(rec.days)) {
          if (!day) continue
          const dTok = pickTok(day)
          const dCalls = hsNum(day.calls)
          const okR = inRange(dk)

          if (okR) {
            wsEntry.tokens += dTok
            if (!hitWs && (hsNum(day.total) > 0 || dCalls > 0)) {
              hitWs = true
              wsEntry.sessions += 1
            }
          }
          if (!matchWs) continue

          // 热力图始终保留近 182 天全量轨迹（按当前项目与口径过滤），图表则按时间窗截取
          dayTotals[dk] = (dayTotals[dk] || 0) + dTok
          dayCalls[dk] = (dayCalls[dk] || 0) + dCalls

          if (day.models && typeof day.models === 'object') {
            for (const mSpec of Object.values(day.models)) {
              const mLabel = hsFormatModelDisplay(mSpec?.model, mSpec?.provider)
              const mTok = pickTok(mSpec)
              if (mTok > 0 || metricMode !== 'billable') {
                const dm = dayModels[dk] || (dayModels[dk] = {})
                dm[mLabel] = (dm[mLabel] || 0) + mTok
              }
            }
          }

          if (!okR) continue
          if (hsNum(day.total) > 0 || dCalls > 0) {
            activeDays.add(dk)
            if (!hitSession) {
              hitSession = true
              if (isSub) subagentSessions += 1
              else mainSessions += 1
            }
          }

          totalTokens += dTok
          if (isSub) subagentTokens += dTok
          else mainTokens += dTok
          totalCalls += dCalls
          const cr = hsNum(day.cacheRead)
          totalCacheRead += cr
          totalInput += hsNum(day.input) + cr + hsNum(day.cacheWrite)

          if (day.models && typeof day.models === 'object') {
            for (const mSpec of Object.values(day.models)) {
              const mLabel = hsFormatModelDisplay(mSpec?.model, mSpec?.provider)
              const entry = modelMap[mLabel] || (modelMap[mLabel] = {
                id: mLabel,
                provider: String(mSpec?.provider || ''),
                tokens: 0,
                input: 0,
                output: 0,
                cacheRead: 0,
                cacheWrite: 0,
                calls: 0,
              })
              entry.tokens += pickTok(mSpec)
              entry.input += hsNum(mSpec?.input)
              entry.output += hsNum(mSpec?.output)
              entry.cacheRead += hsNum(mSpec?.cacheRead)
              entry.cacheWrite += hsNum(mSpec?.cacheWrite)
              entry.calls += hsNum(mSpec?.calls)
            }
          }
        }
      }

      const models = Object.values(modelMap)
        .map((m) => {
          const inp = m.input + m.cacheRead + m.cacheWrite
          return {
            ...m,
            cacheHitRate: inp > 0 ? m.cacheRead / inp : null,
          }
        })
        .sort((a, b) => b.tokens - a.tokens || b.calls - a.calls || a.id.localeCompare(b.id))

      const workspaces = Object.values(wsMap)
        .filter((w) => w.tokens > 0 || w.sessions > 0)
        .sort((a, b) => b.tokens - a.tokens || a.id.localeCompare(b.id))

      const chartDays = rangeObj.days > 0 && rangeObj.days < 30 ? rangeObj.days : 30
      const chartStart = hsRangeStartKey(chartDays, nowDate)
      const modelDays = Object.keys(dayModels)
        .filter((dk) => !chartStart || dk >= chartStart)
        .sort()
        .map((dk) => ({ date: dk, models: dayModels[dk] }))

      let funBook = ''
      if (totalTokens > 0) {
        const pick = typeof opts.bookPick === 'number' && Number.isFinite(opts.bookPick)
          ? Math.max(0, Math.min(0.999999, opts.bookPick))
          : 0.25
        let idx = Math.min(HS_BOOKS.length - 1, Math.floor(pick * HS_BOOKS.length))
        while (idx > 0 && totalTokens < HS_BOOKS[idx].tokens) idx -= 1
        const book = HS_BOOKS[idx]
        const count = Math.max(1, Math.round(totalTokens / book.tokens))
        funBook = metricMode === 'billable'
          ? `你的计费 Token 用量相当于 ${hsFmtCount(count)} 本${book.title}。`
          : `你的 Token 用量相当于 ${hsFmtCount(count)} 本${book.title}。`
      }

      return {
        metricMode,
        sessions: mainSessions + subagentSessions,
        mainSessions,
        subagentSessions,
        calls: totalCalls,
        tokens: totalTokens,
        mainTokens,
        subagentTokens,
        totalInput,
        cacheReadTokens: totalCacheRead,
        cacheHitRate: totalInput > 0 ? totalCacheRead / totalInput : null,
        activeDays: activeDays.size,
        favoriteModel: models[0]?.id || '—',
        grid: buildHeatGrid(dayTotals, dayCalls, nowDate),
        funBook,
        models,
        modelDays,
        workspaces,
      }
    }

    function hsBuildSplinePath(series, top) {
      const n = series.length
      if (!n) return { pts: [], lineD: '', areaD: '' }
      const f = (v) => v.toFixed(1)
      const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
      const pts = series.map((v, i) => [
        n < 2 ? 500 : ((i + 0.5) / n) * 1000,
        Math.max(4, 150 - (top > 0 ? (v / top) * 144 : 0)),
      ])
      let lineD = n < 2 ? `M0 ${f(pts[0][1])} L1000 ${f(pts[0][1])}` : `M${f(pts[0][0])} ${f(pts[0][1])}`
      for (let i = 0; i < n - 1; i += 1) {
        const a = pts[i ? i - 1 : 0]
        const b = pts[i]
        const c = pts[i + 1]
        const e = pts[i + 2 < n ? i + 2 : n - 1]
        const lo = Math.min(b[1], c[1])
        const hi = Math.max(b[1], c[1])
        const cp1x = b[0] + (c[0] - a[0]) / 6
        const cp1y = clamp(b[1] + (c[1] - a[1]) / 6, lo, hi)
        const cp2x = c[0] - (e[0] - b[0]) / 6
        const cp2y = clamp(c[1] - (e[1] - b[1]) / 6, lo, hi)
        lineD += ` C${f(cp1x)} ${f(cp1y)} ${f(cp2x)} ${f(cp2y)} ${f(c[0])} ${f(c[1])}`
      }
      const areaD = `${lineD} L${n < 2 ? 1000 : f(pts[n - 1][0])} 150 L${n < 2 ? 0 : f(pts[0][0])} 150 Z`
      return { pts, lineD, areaD }
    }

    function isVisibleHeroCandidate(el, win) {
      if (!el || el.hidden || el.getAttribute?.('aria-hidden') === 'true') return false
      if (el.style?.display === 'none' || el.style?.visibility === 'hidden') return false
      if (typeof win?.getComputedStyle === 'function') {
        try {
          const cs = win.getComputedStyle(el)
          if (cs?.display === 'none' || cs?.visibility === 'hidden') return false
        } catch { /* 忽略样式读取异常 */ }
      }
      return true
    }

    /** 定位新对话首页中用于挂载 Studio 统计面板的真正 composerStack 容器与各区段节点。 */
    function findHeroMountAnchor(doc) {
      const win = doc?.defaultView || (typeof window !== 'undefined' ? window : null)
      const rawCandidates = typeof doc?.querySelectorAll === 'function'
        ? Array.from(doc.querySelectorAll('[data-phase="hero"], [data-content-phase="hero"]'))
        : []
      const fallbackSingle = !rawCandidates.length
        ? doc?.querySelector?.('[data-phase="hero"], [data-content-phase="hero"]')
        : null
      if (fallbackSingle) rawCandidates.push(fallbackSingle)
      if (!rawCandidates.length) return null

      // 优先匹配真正可见、且包含输入框卡片的首页舞台（避免命中离屏/隐藏的历史或占位节点）
      const ordered = [
        ...rawCandidates.filter((el) => isVisibleHeroCandidate(el, win)),
        ...rawCandidates.filter((el) => !isVisibleHeroCandidate(el, win)),
      ]

      let heroRoot = null
      let seat = null
      let card = null
      for (const cand of ordered) {
        const cSeat = cand.querySelector?.('[data-composer-seat]') || null
        const cCard = cSeat?.querySelector?.('[data-composer-card]') || cand.querySelector?.('[data-composer-card]') || null
        if (cCard) {
          heroRoot = cand
          seat = cSeat || cand
          card = cCard
          break
        }
      }
      if (!heroRoot || !card) return null

      // 从 card 向上寻找真正的 composerStack：
      // 关键判据：包含 card 的分支前面必须至少有一个兄弟节点（HeroShell / heroWorkspaceRow）。
      // 这样可以精准跳过 InputBar（其内部 [data-composer-card] 排在首位、[data-composer-dock] 在后），
      // 也跳过仅有一个子节点的 data-chain-overlay-fallback 包装层，并允许走到 seat/heroRoot 本身。
      let stack = null
      let cur = card.parentNode
      const stopNode = heroRoot.parentNode || null
      while (cur && cur !== stopNode) {
        const nonSelfKids = Array.from(cur.children || []).filter((el) => el.id !== 'op-home-studio-seat')
        const cardIdx = nonSelfKids.findIndex((el) => el === card || el.contains?.(card))
        if (cardIdx > 0) {
          stack = cur
          break
        }
        cur = cur.parentNode
      }

      if (stack) {
        const kids = Array.from(stack.children || []).filter((el) => el.id !== 'op-home-studio-seat')
        const cardIdx = kids.findIndex((el) => el === card || el.contains?.(card))
        if (cardIdx > 0) {
          const cardBranch = kids[cardIdx]
          const beforeCard = kids.slice(0, cardIdx)
          const heroShell = beforeCard[0] || null
          const wsRow = beforeCard.slice(1).find((el) => el.querySelector?.('button')) || beforeCard[1] || null
          const before = wsRow || cardBranch
          return { heroRoot, parent: stack, before, heroShell, wsRow, cardBranch }
        }
      }

      // 兜底：若未来宿主改版导致标题不在同层，依然挂载到输入框正上方避免统计栏完全消失
      const fallbackParent = card.parentNode
      if (!fallbackParent) return null
      return { heroRoot, parent: fallbackParent, before: card, heroShell: null, wsRow: null, cardBranch: card }
    }

    /**
     * 挂载首页 Studio 统计仪表盘。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     * @param {object} telemetryCtrl 三源余额遥测控制器。
     * @param {{fetchImpl?: Function, storage?: Storage, onOpenDock?: Function}} [options]
     */
    function mountHomeStudio(doc, prefsCtrl, telemetryCtrl, options = {}) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const fetchImpl = options.fetchImpl || (typeof fetch === 'function' ? fetch : null)
      const storage = options.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null)

      let activeTab = 'overview' // overview | models | balances
      let activeRange = 'all'
      let activeWorkspace = 'all'
      let metricMode = 'all'
      let isExpanded = false
      let modelsExpanded = false
      let focusedModelId = ''
      let bookPick = Math.random()
      let loading = true
      let records = []
      let lastFetchAt = 0
      let inflight = null
      let disposed = false
      let syncRaf = 0
      let markedHeroRoot = null
      let markedStack = null
      let markedHeadline = null
      let markedBottomAnchor = null

      function clearHeroMarks() {
        if (markedHeroRoot) {
          markedHeroRoot.removeAttribute?.('data-op-hero-studio-root')
          markedHeroRoot = null
        }
        if (markedStack) {
          markedStack.removeAttribute?.('data-op-hero-studio')
          markedStack = null
        }
        if (markedHeadline) {
          markedHeadline.removeAttribute?.('data-op-hero-headline')
          markedHeadline = null
        }
        if (markedBottomAnchor) {
          markedBottomAnchor.removeAttribute?.('data-op-hero-dock-bottom')
          markedBottomAnchor = null
        }
      }

      try {
        if (storage?.getItem?.(HS_EXPAND_STORAGE_KEY) === '1') isExpanded = true
        if (storage?.getItem?.(HS_METRIC_STORAGE_KEY) === 'billable') metricMode = 'billable'
      } catch { /* 忽略存储异常 */ }

      const seatEl = doc.createElement('div')
      seatEl.id = 'op-home-studio-seat'
      seatEl.className = 'op-hs-seat'

      const panelEl = doc.createElement('section')
      panelEl.id = 'op-home-studio-panel'
      panelEl.className = 'op-hs-panel'
      panelEl.setAttribute('aria-label', '使用统计仪表盘')

      const bodyEl = doc.createElement('div')
      bodyEl.className = 'op-hs-body'
      panelEl.appendChild(bodyEl)
      seatEl.appendChild(panelEl)

      function el(tag, cls, text, attrs) {
        const node = doc.createElement(tag)
        if (cls) node.className = cls
        if (text !== undefined && text !== null) node.textContent = String(text)
        if (attrs) {
          for (const [k, v] of Object.entries(attrs)) {
            if (v !== undefined && v !== null) node.setAttribute(k, String(v))
          }
        }
        return node
      }

      function svgEl(tag, attrs = {}) {
        const node = typeof doc.createElementNS === 'function'
          ? doc.createElementNS('http://www.w3.org/2000/svg', tag)
          : doc.createElement(tag)
        for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v))
        return node
      }

      async function fetchStudioStats(force = false) {
        if (disposed || !fetchImpl) {
          loading = false
          render()
          return
        }
        const now = Date.now()
        if (!force && lastFetchAt > 0 && now - lastFetchAt < 45_000) return
        if (inflight) return inflight
        inflight = (async () => {
          try {
            const res = await fetchImpl(`${HS_STATS_URL}${force ? '?refresh=1' : ''}`, { cache: 'no-store' })
            if (res?.ok) {
              const data = await res.json()
              if (data?.ok && Array.isArray(data.records)) {
                records = data.records
                lastFetchAt = Date.now()
              }
            }
          } catch { /* 网络暂不可用时保持已有缓存 */ }
          finally {
            loading = false
            inflight = null
            if (!disposed && seatEl.isConnected) render()
          }
        })()
        return inflight
      }

      function getBalanceChannels() {
        const snap = telemetryCtrl?.getSnapshot?.() || null
        const sources = snap?.sources || {}
        const byProv = snap?.usage?.byProvider || {}

        const sumProv = (matcher) => {
          let tok = 0
          let turns = 0
          for (const [p, b] of Object.entries(byProv)) {
            if (!matcher.test(p)) continue
            tok += hsNum(b?.total)
            turns += hsNum(b?.turns)
          }
          return { tok, turns }
        }

        const items = [
          {
            key: 'deepseek',
            label: 'DeepSeek',
            data: sources.deepseek,
            today: sumProv(/deepseek/i),
            detail: (d) => {
              if (!d || (d.status !== 'ready' && d.status !== 'partial')) return d?.error || (d?.status === 'disabled' ? '已在控制中心关闭' : '未配置或未登录')
              const parts = []
              if (hsNum(d.toppedUp) > 0) parts.push(`充值 ¥${d.toppedUp}`)
              if (hsNum(d.granted) > 0) parts.push(`赠金 ¥${d.granted}`)
              return parts.join(' · ') || (d.source === 'account' ? '官方账号钱包' : 'API 可用余额')
            },
          },
          {
            key: 'aliyun',
            label: '阿里云',
            data: sources.aliyun,
            today: sumProv(/qwen|aliyun|bailian|dashscope/i),
            detail: (d) => {
              if (!d || (d.status !== 'ready' && d.status !== 'partial')) return d?.error || (d?.status === 'disabled' ? '已在控制中心关闭' : '未配置账单凭据')
              const parts = []
              if (hsNum(d.balance?.cash) > 0) parts.push(`现金 ¥${d.balance.cash}`)
              if (hsNum(d.coupons?.availableBalance) > 0) parts.push(`代金券 ¥${d.coupons.availableBalance}`)
              return parts.join(' · ') || 'BSS 账户可用余额'
            },
          },
          {
            key: 'kimi',
            label: 'Kimi',
            data: sources.kimi,
            today: sumProv(/kimi|moonshot/i),
            detail: (d) => {
              if (!d || (d.status !== 'ready' && d.status !== 'partial')) return d?.error || (d?.status === 'disabled' ? '已在控制中心关闭' : '未配置 API Key')
              const parts = []
              if (hsNum(d.cash) > 0) parts.push(`现金 ¥${d.cash}`)
              if (hsNum(d.voucher) > 0) parts.push(`券 ¥${d.voucher}`)
              return parts.join(' · ') || 'Moonshot 可用余额'
            },
          },
        ]

        const totalNum = items.reduce((s, it) => {
          const ok = it.data?.status === 'ready' || it.data?.status === 'partial'
          return s + (ok ? hsNum(it.data?.total) : 0)
        }, 0)

        return { snap, items, totalNum }
      }

      function renderCompactBalancesSide() {
        const { snap, items } = getBalanceChannels()
        const side = el('div', 'op-hs-side')

        const head = el('div', 'op-hs-side-head')
        const title = el('div', 'op-hs-side-title')
        title.appendChild(el('span', 'op-hs-side-dot'))
        title.appendChild(el('span', '', '实时余额'))
        const syncBtn = el('button', 'op-hs-mini-btn', '同步', { type: 'button', title: '立即刷新余额与统计' })
        syncBtn.addEventListener('click', () => {
          telemetryCtrl?.refresh?.(true)
          fetchStudioStats(true)
        })
        head.appendChild(title)
        head.appendChild(syncBtn)
        side.appendChild(head)

        const list = el('div', 'op-hs-side-list')
        for (const item of items) {
          const ok = item.data?.status === 'ready' || item.data?.status === 'partial'
          const card = el('div', 'op-hs-bal-mini', null, { 'data-source': item.key })
          const row = el('div', 'op-hs-bal-mini-row')
          const nameWrap = el('span', 'op-hs-bal-mini-name-wrap')
          nameWrap.appendChild(el('span', 'op-hs-bal-dot'))
          nameWrap.appendChild(el('span', 'op-hs-bal-mini-name', item.label))
          row.appendChild(nameWrap)
          row.appendChild(el('span', 'op-hs-bal-mini-amt', ok ? `¥${item.data.total}` : '—'))
          card.appendChild(row)
          card.appendChild(el('div', 'op-hs-bal-mini-sub', item.detail(item.data)))
          list.appendChild(card)
        }
        side.appendChild(list)

        const foot = el('div', 'op-hs-side-foot')
        const totalLabel = snap?.summary?.totalCny ? `合计 ¥${snap.summary.totalCny}` : '等待余额数据'
        foot.appendChild(el('span', 'op-hs-side-sum', totalLabel))
        const inspectBtn = el('button', 'op-hs-inspect-btn', '详情 ›', { type: 'button' })
        inspectBtn.addEventListener('click', () => {
          activeTab = 'balances'
          render()
        })
        foot.appendChild(inspectBtn)
        side.appendChild(foot)

        return side
      }

      function renderBalancesTab() {
        const { snap, items } = getBalanceChannels()
        const wrap = el('div', 'op-hs-balances')

        const bar = el('div', 'op-hs-bal-toolbar')
        const sumText = snap?.summary?.totalCny
          ? `可用总额 ¥${snap.summary.totalCny} · 今日消耗 ${hsFmtTokens(snap?.usage?.today?.total || 0)} tok`
          : '正在获取余额…'
        bar.appendChild(el('span', 'op-hs-bal-summary', sumText))
        const refreshBtn = el('button', 'op-hs-mini-btn', '刷新', { type: 'button' })
        refreshBtn.addEventListener('click', () => {
          telemetryCtrl?.refresh?.(true)
          fetchStudioStats(true)
        })
        bar.appendChild(refreshBtn)
        wrap.appendChild(bar)

        const grid = el('div', 'op-hs-bal-grid')
        for (const item of items) {
          const st = item.data?.status || 'loading'
          const ok = st === 'ready' || st === 'partial'
          const badgeMap = {
            ready: ['正常', 'ok'],
            partial: ['部分可用', 'warn'],
            disabled: ['已关闭', 'muted'],
            unconfigured: ['未配置', 'muted'],
            error: ['异常', 'err'],
            loading: ['查询中', 'muted'],
          }
          const [badgeText, badgeKind] = badgeMap[st] || ['未知', 'muted']

          const card = el('div', 'op-hs-bal-card', null, { 'data-source': item.key })
          const cHead = el('div', 'op-hs-bal-card-head')
          const nameWrap = el('span', 'op-hs-bal-mini-name-wrap')
          nameWrap.appendChild(el('span', 'op-hs-bal-dot'))
          nameWrap.appendChild(el('span', 'op-hs-bal-name', item.label))
          cHead.appendChild(nameWrap)
          if (st !== 'unconfigured') cHead.appendChild(el('span', 'op-hs-bal-badge', badgeText, { 'data-kind': badgeKind }))
          if (st === 'unconfigured') {
            const setup = el('button', 'op-hs-setup', '去配置 ›')
            setup.type = 'button'
            setup.addEventListener('click', () => options.onOpenDock?.('telemetry'))
            cHead.appendChild(setup)
          }
          card.appendChild(cHead)

          card.appendChild(el('div', 'op-hs-bal-value', ok ? `¥${item.data.total}` : '—'))

          card.appendChild(el('div', 'op-hs-bal-detail', item.detail(item.data)))
          const todayLine = item.today.tok > 0
            ? `今日 ${hsFmtTokens(item.today.tok)} tok · ${item.today.turns} 次调用`
            : '今日暂无调用记录'
          card.appendChild(el('div', 'op-hs-bal-foot', todayLine))
          grid.appendChild(card)
        }
        wrap.appendChild(grid)
        return wrap
      }

      function renderModelsTab(agg) {
        const wrap = el('div', 'op-hs-models-wrap', null, {
          'data-has-focus': focusedModelId ? '1' : '0',
        })
        const models = agg.models || []
        if (!models.length) {
          wrap.appendChild(el('div', 'op-hs-empty', loading ? '正在汇总本地模型消耗…' : '当前筛选范围内暂无模型用量记录'))
          return wrap
        }

        const columns = agg.modelDays || []
        const allIds = models.map((m) => m.id)
        for (const col of columns) {
          for (const k of Object.keys(col.models || {})) allIds.push(k)
        }
        if (focusedModelId && !allIds.includes(focusedModelId)) focusedModelId = ''

        const colors = resolveStudioModelColors(allIds)
        const isLight = doc.body?.getAttribute?.('data-op-effective-theme') === 'light'
        const colorOf = (id) => (isLight ? colors[id]?.light : colors[id]?.dark) || '#60A5FA'
        const totalAll = models.reduce((s, m) => s + m.tokens, 0)

        if (focusedModelId) {
          const rec = models.find((m) => m.id === focusedModelId)
          const pct = rec && totalAll > 0 ? `${((rec.tokens / totalAll) * 100).toFixed(1)}%` : ''
          const focusBar = el('div', 'op-hs-focus-bar')
          const info = el('span', 'op-hs-focus-info')
          const sw = el('span', 'op-hs-model-swatch')
          sw.style.background = colorOf(focusedModelId)
          info.appendChild(sw)
          info.appendChild(el('span', '', `聚焦模型：${focusedModelId}${rec ? ` (${hsFmtTokens(rec.tokens)}${pct ? ` · ${pct}` : ''})` : ''}`))
          const resetBtn = el('button', 'op-hs-focus-reset', '恢复全览', { type: 'button' })
          resetBtn.addEventListener('click', () => {
            focusedModelId = ''
            render()
          })
          focusBar.appendChild(info)
          focusBar.appendChild(resetBtn)
          wrap.appendChild(focusBar)
        }

        if (columns.length > 0) {
          const series = columns.map((col) => {
            if (focusedModelId) return hsNum(col.models?.[focusedModelId])
            return Object.values(col.models || {}).reduce((s, v) => s + hsNum(v), 0)
          })
          const dayTotals = columns.map((col) => Object.values(col.models || {}).reduce((s, v) => s + hsNum(v), 0))
          const peakDay = Math.max(1, ...dayTotals)
          const chartTop = peakDay * 1.12

          const chart = el('div', 'op-hs-chart')
          const plot = el('div', 'op-hs-chart-plot')

          // Y 轴刻度标签
          for (const ratio of [1, 0.5, 0]) {
            const tick = el('span', 'op-hs-chart-tick', ratio === 0 ? '0' : hsFmtTokens(chartTop * ratio))
            tick.style.bottom = `${ratio * 100}%`
            plot.appendChild(tick)
          }

          // 堆叠柱状列
          const bars = el('div', 'op-hs-chart-bars')
          for (let i = 0; i < columns.length; i += 1) {
            const col = columns[i]
            const colTotal = dayTotals[i]
            const colEl = el('div', 'op-hs-chart-col')
            colEl.style.height = `${Math.max(0, Math.min(100, (colTotal / chartTop) * 100)).toFixed(2)}%`
            const entries = Object.entries(col.models || {})
              .filter(([, v]) => v > 0)
              .sort((a, b) => b[1] - a[1])
            for (const [mId, val] of entries) {
              const seg = el('span', 'op-hs-chart-seg', null, {
                'data-model-id': mId,
                'data-focus': !focusedModelId ? 'none' : mId === focusedModelId ? 'active' : 'dim',
                title: `${hsFmtShortDate(col.date)} · ${mId} · ${hsFmtTokens(val)} tok`,
              })
              seg.style.height = `${colTotal > 0 ? ((val / colTotal) * 100).toFixed(2) : 0}%`
              seg.style.background = colorOf(mId)
              seg.addEventListener('click', () => {
                focusedModelId = focusedModelId === mId ? '' : mId
                render()
              })
              colEl.appendChild(seg)
            }
            bars.appendChild(colEl)
          }
          plot.appendChild(bars)

          // 平滑贝塞尔趋势曲线与网格线
          const spline = hsBuildSplinePath(series, chartTop)
          const svg = svgEl('svg', {
            class: 'op-hs-chart-svg',
            viewBox: '0 0 1000 150',
            preserveAspectRatio: 'none',
            'aria-hidden': 'true',
          })
          svg.appendChild(svgEl('line', { class: 'op-hs-chart-grid', x1: '0', y1: '75', x2: '1000', y2: '75' }))
          if (spline.areaD) {
            svg.appendChild(svgEl('path', {
              class: 'op-hs-chart-area',
              d: spline.areaD,
              fill: 'currentColor',
              'fill-opacity': '0.10',
            }))
          }
          if (spline.lineD) {
            svg.appendChild(svgEl('path', {
              class: 'op-hs-chart-line',
              d: spline.lineD,
              fill: 'none',
            }))
          }
          plot.appendChild(svg)

          // 峰值发光圆点
          let peakIdx = 0
          for (let i = 1; i < series.length; i += 1) {
            if (series[i] > series[peakIdx]) peakIdx = i
          }
          if (series[peakIdx] > 0 && spline.pts[peakIdx]) {
            const dot = el('span', 'op-hs-chart-peak')
            dot.style.left = `${(spline.pts[peakIdx][0] / 10).toFixed(2)}%`
            dot.style.bottom = `${((150 - spline.pts[peakIdx][1]) / 1.5).toFixed(2)}%`
            plot.appendChild(dot)
          }

          chart.appendChild(plot)

          // X 轴首/中/尾日期标签
          const axis = el('div', 'op-hs-chart-axis')
          const picks = columns.length === 1
            ? [0]
            : columns.length === 2
              ? [0, 1]
              : [0, Math.floor((columns.length - 1) / 2), columns.length - 1]
          for (const idx of picks) {
            const lbl = el('span', 'op-hs-chart-label', hsFmtShortDate(columns[idx].date))
            const pos = columns.length < 2 ? 50 : ((idx + 0.5) / columns.length) * 100
            lbl.style.left = `${pos.toFixed(1)}%`
            lbl.style.transform = idx === 0 ? 'none' : idx === columns.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)'
            axis.appendChild(lbl)
          }
          chart.appendChild(axis)
          wrap.appendChild(chart)
        }

        // 模型明细列表
        const listEl = el('div', 'op-hs-models-list')
        const limit = modelsExpanded ? models.length : Math.min(6, models.length)
        for (let i = 0; i < limit; i += 1) {
          const m = models[i]
          const share = totalAll > 0 ? `${((m.tokens / totalAll) * 100).toFixed(1)}%` : '0%'
          const hitStr = m.cacheHitRate !== null ? `缓存 ${Math.round(m.cacheHitRate * 100)}%` : `${m.calls} 次`
          const row = el('div', 'op-hs-model-row', null, {
            'data-model-id': m.id,
            'data-focus': !focusedModelId ? 'none' : m.id === focusedModelId ? 'active' : 'dim',
            title: `点击聚焦 ${m.id} · 输入 ${hsFmtTokens(m.input)} / 输出 ${hsFmtTokens(m.output)}`,
          })
          const sw = el('span', 'op-hs-model-swatch')
          sw.style.background = colorOf(m.id)
          row.appendChild(sw)
          row.appendChild(el('span', 'op-hs-model-name', m.id))
          row.appendChild(el('span', 'op-hs-model-meta', `${hsFmtTokens(m.tokens)} · ${hitStr}`))
          row.appendChild(el('span', 'op-hs-model-share', share))
          row.addEventListener('click', () => {
            focusedModelId = focusedModelId === m.id ? '' : m.id
            render()
          })
          listEl.appendChild(row)
        }
        wrap.appendChild(listEl)

        if (models.length > 6) {
          const moreBtn = el('button', 'op-hs-models-more', modelsExpanded ? '收起多余模型' : `展开全部 ${models.length} 个模型`, { type: 'button' })
          moreBtn.addEventListener('click', () => {
            modelsExpanded = !modelsExpanded
            render()
          })
          wrap.appendChild(moreBtn)
        }

        return wrap
      }

      function renderOverviewMain(agg) {
        const frag = el('div', 'op-hs-overview-main')
        const isSkel = loading && records.length === 0

        const subPct = agg.tokens > 0 && agg.subagentTokens > 0
          ? Math.round((agg.subagentTokens / agg.tokens) * 100)
          : 0
        const tokenSub = agg.subagentTokens > 0
          ? `主会话 ${100 - subPct}% · 子代理 ${subPct}%`
          : '仅本地'
        const sessSub = agg.subagentSessions > 0
          ? `主会话 ${agg.mainSessions} · 子代理 ${agg.subagentSessions}`
          : '本地已保存'
        const cacheText = agg.cacheHitRate !== null ? `${(agg.cacheHitRate * 100).toFixed(1)}%` : '—'
        const cacheTitle = agg.cacheHitRate !== null
          ? `缓存读取 ${hsFmtTokens(agg.cacheReadTokens)} / 总输入 ${hsFmtTokens(agg.totalInput)}`
          : '暂无缓存统计'

        const kpis = [
          ['sessions', '会话数', hsFmtCount(agg.sessions), sessSub, `共 ${agg.sessions} 个会话`],
          ['calls', '消息数', hsFmtCount(agg.calls), '', `共 ${hsFmtCount(agg.calls)} 次模型响应`],
          ['tokens', metricMode === 'billable' ? '计费 Token' : 'Token 总量', hsFmtTokens(agg.tokens), tokenSub, `${hsFmtCount(agg.tokens)} Token`],
          ['days', '活跃天数', hsFmtCount(agg.activeDays), '', `统计范围内活跃 ${agg.activeDays} 天`],
          ['cache', '缓存命中率', cacheText, '仅本地', cacheTitle],
          ['model', '最常用模型', agg.favoriteModel, '', agg.favoriteModel],
        ]

        const statsGrid = el('div', 'op-hs-stats')
        for (const [key, label, value, sub, tip] of kpis) {
          const cell = el('div', 'op-hs-stat', null, {
            'data-stat': key,
            ...(isSkel ? { 'data-skeleton': '1' } : {}),
            title: isSkel ? '' : tip,
          })
          cell.appendChild(el('span', 'op-hs-stat-label', label))
          cell.appendChild(el('span', 'op-hs-stat-value', isSkel ? '' : value))
          if (!isSkel && sub) {
            cell.appendChild(el('span', 'op-hs-stat-sub', sub))
          }
          statsGrid.appendChild(cell)
        }
        frag.appendChild(statsGrid)

        // 182 天活动热力图 + 悬停胶囊提示
        const heat = el('div', 'op-hs-heat', null, isSkel ? { 'data-skeleton': '1' } : null)
        const tipEl = el('div', 'op-hs-heat-tip', '', { 'aria-hidden': 'true' })
        for (const c of agg.grid.cells) {
          const tipText = isSkel
            ? ''
            : `${hsFmtShortDate(c.date)} — ${hsFmtTokens(c.tokens)} Token${c.calls > 0 ? ` · ${c.calls} 条消息` : ''}`
          const cell = el('span', 'op-hs-heat-cell', null, {
            'data-level': String(isSkel ? 0 : c.level),
            ...(tipText ? { 'data-tip': tipText, 'aria-label': tipText } : {}),
          })
          heat.appendChild(cell)
        }
        heat.appendChild(tipEl)

        heat.addEventListener('mouseover', (ev) => {
          const cell = ev.target?.closest?.('.op-hs-heat-cell')
          const tip = cell?.getAttribute?.('data-tip')
          if (!cell || !tip) return
          tipEl.textContent = tip
          const gW = heat.clientWidth || 480
          const cL = cell.offsetLeft || 0
          const cT = cell.offsetTop || 0
          const cW = cell.offsetWidth || 10
          const estW = Math.max(108, Math.min(240, tip.length * 7.2 + 18))
          const left = Math.max(0, Math.min(gW - estW, cL + (cW - estW) * 0.5))
          const top = cT >= 32 ? cT - 30 : cT + (cell.offsetHeight || 10) + 6
          tipEl.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`
          tipEl.setAttribute('data-shown', '1')
        })
        heat.addEventListener('mouseleave', () => {
          tipEl.removeAttribute('data-shown')
        })
        frag.appendChild(heat)

        // 底部趣味名著换算（点击可切换下一本书）
        if (!isSkel && agg.funBook) {
          const funEl = el('button', 'op-hs-fun', agg.funBook, {
            type: 'button',
            title: '点击换一本名著对照',
          })
          funEl.addEventListener('click', () => {
            bookPick = (bookPick + 0.173) % 1
            render()
          })
          frag.appendChild(funEl)
        }

        return frag
      }

      function render() {
        if (disposed) return
        const agg = aggregateStudioRollup(records, {
          rangeId: activeRange,
          workspace: activeWorkspace,
          metricMode,
          bookPick,
        })
        if (activeWorkspace !== 'all' && agg.workspaces.length && !agg.workspaces.some((w) => w.id === activeWorkspace)) {
          activeWorkspace = 'all'
          return render()
        }

        if (isExpanded) {
          seatEl.setAttribute('data-expanded', '1')
          panelEl.setAttribute('data-expanded', '1')
        } else {
          seatEl.removeAttribute('data-expanded')
          panelEl.removeAttribute('data-expanded')
        }

        bodyEl.replaceChildren()

        // 顶部头部：左侧 Tab + 右侧筛选与展开控制
        const head = el('div', 'op-hs-head')
        const headLeft = el('div', 'op-hs-head-left')
        const tabs = el('div', 'op-hs-tabs', null, { role: 'tablist' })
        for (const [id, label] of [
          ['overview', '概览'],
          ['models', '模型'],
          ['balances', '余额'],
        ]) {
          const btn = el('button', 'op-hs-tab', label, {
            type: 'button',
            role: 'tab',
            'data-tab': id,
            ...(activeTab === id ? { 'data-active': '1', 'aria-selected': 'true' } : { 'aria-selected': 'false' }),
          })
          btn.addEventListener('click', () => {
            if (activeTab === id) return
            activeTab = id
            if (id !== 'models') focusedModelId = ''
            if (id === 'balances') telemetryCtrl?.refresh?.(false)
            render()
          })
          tabs.appendChild(btn)
        }
        headLeft.appendChild(tabs)

        const headRight = el('div', 'op-hs-head-right')
        if (activeTab !== 'balances') {
          // 项目下拉筛选
          const wsSelect = el('select', 'op-hs-ws-select', null, { 'aria-label': '按项目筛选' })
          const optAll = el('option', '', '全部项目')
          optAll.value = 'all'
          wsSelect.appendChild(optAll)
          for (const ws of agg.workspaces) {
            const opt = el('option', '', `${ws.id} (${hsFmtTokens(ws.tokens)})`)
            opt.value = ws.id
            wsSelect.appendChild(opt)
          }
          wsSelect.value = activeWorkspace
          wsSelect.addEventListener('change', () => {
            activeWorkspace = wsSelect.value || 'all'
            render()
          })
          headRight.appendChild(wsSelect)

          // 总计 / 计费 切换胶囊
          const metricGroup = el('div', 'op-hs-pill-group', null, { role: 'group', 'aria-label': 'Token 口径' })
          for (const [mId, mLabel, mTip] of [
            ['all', '总计', '统计全部 Token 用量（含缓存读取）'],
            ['billable', '计费', '不含缓存读取（Cache Read）'],
          ]) {
            const mBtn = el('button', 'op-hs-pill-btn', mLabel, {
              type: 'button',
              'data-metric': mId,
              title: mTip,
              ...(metricMode === mId ? { 'data-active': '1', 'aria-pressed': 'true' } : { 'aria-pressed': 'false' }),
            })
            mBtn.addEventListener('click', () => {
              if (metricMode === mId) return
              metricMode = mId
              try { storage?.setItem?.(HS_METRIC_STORAGE_KEY, metricMode) } catch { /* 忽略 */ }
              render()
            })
            metricGroup.appendChild(mBtn)
          }
          headRight.appendChild(metricGroup)

          // 全部 / 30 天 / 7 天 切换胶囊
          const rangeGroup = el('div', 'op-hs-pill-group', null, { role: 'group', 'aria-label': '时间范围' })
          for (const r of HS_RANGES) {
            const rBtn = el('button', 'op-hs-pill-btn', r.label, {
              type: 'button',
              'data-range': r.id,
              ...(activeRange === r.id ? { 'data-active': '1', 'aria-pressed': 'true' } : { 'aria-pressed': 'false' }),
            })
            rBtn.addEventListener('click', () => {
              if (activeRange === r.id) return
              activeRange = r.id
              render()
            })
            rangeGroup.appendChild(rBtn)
          }
          headRight.appendChild(rangeGroup)
        }

        // 双栏展开/收起切换按钮
        const expBtn = el('button', 'op-hs-exp-btn', isExpanded ? '⤡' : '⤢', {
          type: 'button',
          'aria-expanded': isExpanded ? 'true' : 'false',
          title: isExpanded ? '收起紧凑视图' : '展开双栏视图（并排显示余额）',
        })
        expBtn.addEventListener('click', () => {
          isExpanded = !isExpanded
          try { storage?.setItem?.(HS_EXPAND_STORAGE_KEY, isExpanded ? '1' : '0') } catch { /* 忽略 */ }
          render()
        })
        headRight.appendChild(expBtn)

        head.appendChild(headLeft)
        head.appendChild(headRight)
        bodyEl.appendChild(head)

        if (activeTab === 'balances') {
          bodyEl.appendChild(renderBalancesTab())
          return
        }
        if (activeTab === 'models') {
          bodyEl.appendChild(renderModelsTab(agg))
          return
        }

        const overviewMain = renderOverviewMain(agg)
        if (isExpanded) {
          const split = el('div', 'op-hs-split')
          split.appendChild(overviewMain)
          split.appendChild(renderCompactBalancesSide())
          bodyEl.appendChild(split)
        } else {
          bodyEl.appendChild(overviewMain)
        }
      }

      function syncMount() {
        syncRaf = 0
        if (disposed) return
        const enabled = prefsCtrl?.get?.()?.homeStudio !== false
        if (!enabled) {
          if (seatEl.isConnected) seatEl.remove()
          clearHeroMarks()
          return
        }
        const anchor = findHeroMountAnchor(doc)
        if (!anchor) {
          if (seatEl.isConnected) seatEl.remove()
          clearHeroMarks()
          return
        }
        if (markedHeroRoot && markedHeroRoot !== anchor.heroRoot) {
          markedHeroRoot.removeAttribute?.('data-op-hero-studio-root')
        }
        markedHeroRoot = anchor.heroRoot || null
        markedHeroRoot?.setAttribute?.('data-op-hero-studio-root', '1')

        if (markedStack && markedStack !== anchor.parent) {
          markedStack.removeAttribute?.('data-op-hero-studio')
        }
        markedStack = anchor.parent
        markedStack?.setAttribute?.('data-op-hero-studio', '1')

        if (markedHeadline && markedHeadline !== anchor.heroShell) {
          markedHeadline.removeAttribute?.('data-op-hero-headline')
        }
        markedHeadline = anchor.heroShell || null
        markedHeadline?.setAttribute?.('data-op-hero-headline', '1')

        const nextBottomAnchor = anchor.wsRow || anchor.cardBranch || null
        if (markedBottomAnchor && markedBottomAnchor !== nextBottomAnchor) {
          markedBottomAnchor.removeAttribute?.('data-op-hero-dock-bottom')
        }
        markedBottomAnchor = nextBottomAnchor
        markedBottomAnchor?.setAttribute?.('data-op-hero-dock-bottom', '1')

        const wasConnected = seatEl.isConnected
        if (!wasConnected || seatEl.parentNode !== anchor.parent || seatEl.nextSibling !== anchor.before) {
          anchor.parent.insertBefore(seatEl, anchor.before)
        }
        if (!wasConnected || !bodyEl.children?.length) {
          if (!wasConnected) bookPick = Math.random()
          render()
          fetchStudioStats(false)
        }
      }

      function scheduleSync() {
        if (disposed || syncRaf) return
        if (typeof win?.requestAnimationFrame === 'function') {
          syncRaf = win.requestAnimationFrame(syncMount)
        } else {
          syncMount()
        }
      }

      const onKeyDown = (ev) => {
        if (ev?.key === 'Escape' && focusedModelId && seatEl.isConnected) {
          focusedModelId = ''
          render()
        }
      }

      const MO = win?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
      let observer = null
      if (MO && doc.body) {
        observer = new MO(() => scheduleSync())
        try {
          observer.observe(doc.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-phase', 'data-content-phase'],
          })
        } catch { observer = null }
      }

      const unsubPrefs = prefsCtrl?.subscribe?.(() => {
        scheduleSync()
        if (seatEl.isConnected) render()
      })
      const unsubTel = telemetryCtrl?.subscribe?.(() => {
        if (seatEl.isConnected && (activeTab === 'balances' || isExpanded)) {
          render()
        }
      })

      const unsubAura = options.auraCtrl?.subscribe?.((phase) => {
        if (phase === 'hero') scheduleSync()
        else syncMount()
      })

      // 轻量保活轮询：防止宿主在切换会话时通过非 data-phase 属性/样式显隐切换导致漏挂
      let keepAliveTimer = null
      if (typeof setInterval === 'function') {
        keepAliveTimer = setInterval(() => {
          if (disposed || doc.hidden) return
          const want = prefsCtrl?.get?.()?.homeStudio !== false
          if (!want) {
            if (seatEl.isConnected) syncMount()
            return
          }
          if (!seatEl.isConnected) {
            syncMount()
            return
          }
          if (markedHeroRoot && !markedHeroRoot.isConnected) {
            syncMount()
          }
        }, 700)
        keepAliveTimer?.unref?.()
      }

      const onWinFocus = () => {
        if (!disposed) scheduleSync()
      }
      win?.addEventListener?.('focus', onWinFocus)

      doc.addEventListener?.('keydown', onKeyDown)
      syncMount()

      function dispose() {
        if (disposed) return
        disposed = true
        if (syncRaf && win?.cancelAnimationFrame) win.cancelAnimationFrame(syncRaf)
        if (keepAliveTimer) {
          clearInterval(keepAliveTimer)
          keepAliveTimer = null
        }
        observer?.disconnect?.()
        unsubPrefs?.()
        unsubTel?.()
        unsubAura?.()
        win?.removeEventListener?.('focus', onWinFocus)
        doc.removeEventListener?.('keydown', onKeyDown)
        clearHeroMarks()
        seatEl.remove()
      }

      return {
        dispose,
        refresh: () => fetchStudioStats(true),
        sync: syncMount,
        getElement: () => seatEl,
      }
    }

    /* === context-vial.js === */
    /**
     * 输入框正下方三枚统计交互按钮（活动节奏 / 会话用量 / 上下文占比）统一绑定的
     * 「实体玻璃试管（Physical Water Vial）」悬停淡入淡出浮层。
     *
     * 视觉与物理引擎移植自原版 Obsidian Prism `vial-core.js`：
     * - 24 节点一维浅水波浪方程 + 阻尼摆倾角 + 上升气泡粒子池 + 顶部坠落液滴 + 湿润管壁反光
     * - 高清 DPR 2D Canvas 渲染：玻璃圆筒外壳、3D 透视椭圆弯月面、动态闪烁星尘、左侧弧面反光与右侧点亮刻度标尺
     * - 指针轻戳/划过试管实时激起波纹与晃动，悬停右侧「系统/消息/工具」图例同步在试管液柱中点亮分层环
     * - 三个按钮统一触发并居中停靠在整排统计条正上方，按钮间无缝滑动不断开；失焦/关闭严格 0fps 休眠
     */

    const WAVE_NODES = 24
    const FIXED_DT = 1 / 120
    const MAX_FRAME_DT = 0.05
    const CSS_W = 104
    const CSS_H = 208
    const TUBE_X = 34
    const TUBE_OUT_R = 23
    const TUBE_IN_R = 20.5
    const RC_OUT = 21
    const RC_IN = 18.8
    const TOP_OUT = 10
    const FLOOR_OUT = 198
    const TOP_IN = 12.5
    const FLOOR_IN = 195.5
    const LIP_Y = TOP_IN + 6
    const HEM_Y = FLOOR_IN - 20
    const TOP_CH = LIP_Y + 6
    const BOT_CH = HEM_Y + 12

    const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v)

    /** 查找输入框下方的宿主原生上下文百分比按钮（如 ◯ 4% / 15%）。 */
    function findHostContextButton(doc) {
      const btns = [...(doc.querySelectorAll?.('button[aria-haspopup="dialog"]') || [])]
      for (const btn of btns) {
        const txt = (btn.textContent || '').trim()
        if (/^\d{1,3}%$/.test(txt)) return btn
      }
      return null
    }

    /**
     * 查找输入框正下方全部三个交互按钮：
     * 1. `[data-composer-stat="activity"]`（如 `1 轮 26 步 · 182 tok/s`）
     * 2. `[data-composer-stat="usage"]`（如 `823K tok · 缓存命中 97%`）
     * 3. `◯ XX%` 上下文按钮
     */
    function findHostComposerStatButtons(doc) {
      const seen = new Set()
      const list = []
      const push = (el) => {
        if (!el || seen.has(el)) return
        seen.add(el)
        list.push(el)
      }

      for (const stat of ['activity', 'usage']) {
        const anchor = doc.querySelector?.(`[data-composer-stat="${stat}"]`)
        if (!anchor) continue
        const innerBtn = anchor.querySelector?.('button')
        push(innerBtn || anchor)
      }

      const ctxBtn = findHostContextButton(doc)
      if (ctxBtn) push(ctxBtn)
      return list
    }

    /** 从输入框下方原生状态栏提取实时百分比、缓存命中率、会话用量与活跃速度。 */
    function readComposerContextSnapshot(doc, telemetrySnap) {
      const btn = findHostContextButton(doc)
      const statButtons = findHostComposerStatButtons(doc)
      const pctMatch = (btn?.textContent || '').trim().match(/^(\d{1,3})%$/)
      const domPercent = pctMatch ? clamp(Number(pctMatch[1]), 0, 100) : null

      const activityText = (doc.querySelector?.('[data-composer-stat="activity"]')?.textContent || '').trim()
      const usageText = (doc.querySelector?.('[data-composer-stat="usage"]')?.textContent || '').trim()

      const cacheMatch = usageText.match(/(\d+(?:\.\d+)?%)/)
      const tokMatch = usageText.match(/([0-9.]+\s*[KMBkmb]?\s*tok)/i)

      const modelEl = doc.querySelector?.('[data-composer-card] [data-provider-id][data-model-id]')
        || doc.querySelector?.('[data-provider-id][data-model-id]')
      const modelName = (modelEl?.textContent || '').trim() || telemetrySnap?.context?.model || '当前模型'

      const apiCtx = telemetrySnap?.context || {}
      const contextWindow = Number(apiCtx.contextWindow) > 0 ? Number(apiCtx.contextWindow) : 1_000_000
      const percent = domPercent !== null ? domPercent : clamp(Number(apiCtx.percent) || 0, 0, 100)
      const usedTokens = domPercent !== null
        ? Math.round((domPercent / 100) * contextWindow)
        : (Number(apiCtx.usedTokens) > 0 ? Number(apiCtx.usedTokens) : 0)
      const streaming = Boolean(doc.querySelector?.('[data-streaming], [data-state="ongoing"]'))

      return {
        triggerBtn: btn,
        statButtons,
        percent,
        usedTokens,
        contextWindow,
        modelName,
        streaming,
        cacheHitText: cacheMatch ? cacheMatch[1] : (apiCtx.lastCacheHitRate != null ? `${apiCtx.lastCacheHitRate}%` : '—'),
        sessionTokText: tokMatch ? tokMatch[1] : '',
        activityText,
        usageText,
      }
    }

    function fmtK(tokens) {
      const v = Number(tokens)
      if (!Number.isFinite(v) || v <= 0) return '0'
      if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(v % 1_000_000 === 0 ? 0 : 2)}M`
      if (v >= 1_000) return `${(v / 1_000).toFixed(v >= 100_000 ? 0 : 1)}k`
      return String(Math.round(v))
    }

    function fmtTickTokens(v) {
      if (v >= 1_000_000) {
        const m = v / 1_000_000
        return `${Number.isInteger(m) ? m : m.toFixed(1).replace(/\.0$/, '')}M`
      }
      if (v >= 1_000) {
        const k = Math.round(v / 100) / 10
        return `${Number.isInteger(k) ? k : k.toFixed(1)}k`
      }
      return String(Math.round(v))
    }

    /**
     * 原版 Obsidian Prism 实体试管 1D 浅水波 + 阻尼摆倾角 + 上升气泡物理引擎。
     */
    function createWaterVialPhysics(opts = {}) {
      const initFill = clamp(Number(opts.fill ?? 0.12), 0.03, 0.98)
      const waveH = new Float32Array(WAVE_NODES)
      const waveV = new Float32Array(WAVE_NODES)
      const nextV = new Float32Array(WAVE_NODES)

      let fill = initFill
      let targetFill = initFill
      let tiltAngle = 0
      let tiltVel = 0
      let wetLeft = 0
      let wetRight = 0
      let streaming = Boolean(opts.streaming)
      let critical = Boolean(opts.critical)
      let time = 0
      let accum = 0
      let dropCooldown = 1.4
      let bubbleCooldown = 0.28

      const bubbles = []
      const drops = []

      // 固定种子的内部星尘微粒（对应原版 6px 物理网格密度：满管约 38 颗，按真实像素高度铺陈，
      // 2% 低液位时自然落入 2–3 颗，54% 液位时约 20 颗，不拥挤也不空荡）
      const stardust = Array.from({ length: 38 }, (_, i) => ({
        u: (((i * 37 + 13) % 100) / 100) * 1.66 - 0.83,
        v: ((i * 53 + 7) % 100) / 100,
        r: 0.55 + ((i * 19) % 9) * 0.07,
        phase: i * 1.37,
        speed: 0.036 + ((i * 11) % 7) * 0.008,
      }))

      const getBaseSurfaceY = () => BOT_CH - fill * (BOT_CH - TOP_CH)

      const sampleWave = (uIn) => {
        const f = clamp((uIn + 1) * 0.5, 0, 1) * (WAVE_NODES - 1)
        const i0 = Math.floor(f)
        const i1 = Math.min(WAVE_NODES - 1, i0 + 1)
        const t = f - i0
        return waveH[i0] * (1 - t) + waveH[i1] * t
      }

      const injectWaveImpulse = (uIn, amp, width = 2.6) => {
        const center = clamp((uIn + 1) * 0.5, 0, 1) * (WAVE_NODES - 1)
        for (let i = 0; i < WAVE_NODES; i += 1) {
          const d = (i - center) / width
          waveV[i] += amp * Math.exp(-d * d)
        }
      }

      const spawnBubble = (xOverride) => {
        const surfY = getBaseSurfaceY()
        const colH = FLOOR_IN - surfY
        if (colH < 10) return
        const maxBubbles = Math.min(8, Math.max(2, Math.round(colH / 20)))
        if (bubbles.length >= maxBubbles) return
        const half = TUBE_IN_R - 4.5
        const baseX = xOverride !== undefined ? clamp(xOverride, -half, half) : (Math.random() * 2 - 1) * half
        bubbles.push({
          baseX,
          x: baseX,
          y: FLOOR_IN - 4 - Math.random() * Math.max(3, colH * 0.22),
          r: 0.85 + Math.random() * 0.55,
          vy: 16 + Math.random() * 16 + (critical ? 9 : 0) + (streaming ? 7 : 0),
          wobbleAmp: 0.7 + Math.random() * 1.1,
          wobbleFreq: 2.2 + Math.random() * 2.0,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.46 + Math.random() * 0.34,
        })
      }

      const spawnDrop = () => {
        if (drops.length >= 3) return
        const surfY = getBaseSurfaceY()
        if (surfY - TOP_IN < 26) return
        drops.push({
          x: (Math.random() - 0.5) * 6,
          y: TOP_IN + 5,
          vy: 28,
          r: 1.5 + Math.random() * 0.55,
        })
      }

      const injectSlosh = (strength = 1.0) => {
        const s = clamp(Number(strength) || 0, -2.5, 2.5)
        tiltVel += s * 1.55
        for (let i = 0; i < WAVE_NODES; i += 1) {
          const u = (i / (WAVE_NODES - 1)) * 2 - 1
          waveV[i] += s * u * 26
        }
        const burst = Math.min(2, Math.ceil(Math.abs(s)))
        for (let k = 0; k < burst; k += 1) spawnBubble()
      }

      const injectFingerPoke = (nx, ny, vx, vy) => {
        const u = clamp(nx, -1, 1)
        const impulse = clamp(-vy * 2.4 + Math.abs(vx) * 0.85, -36, 36)
        injectWaveImpulse(u, impulse, 2.8)
        tiltVel += clamp(vx * 0.045, -1.2, 1.2)
        if (Math.abs(vx) + Math.abs(vy) > 6 && Math.random() < 0.35) {
          spawnBubble(u * (TUBE_IN_R - 5))
        }
      }

      const stepFixed = (dt) => {
        time += dt
        const prevFill = fill
        fill += (targetFill - fill) * Math.min(1, dt * 6.2)
        if (Math.abs(fill - prevFill) > 0.0004) {
          // 液位上升/下降时自动激发轻微中心波动
          injectWaveImpulse(0, (prevFill - fill) * 240, 4.5)
        }

        // 阻尼摆倾角（流式运行时叠加双谐波轻摇，平时静谧微呼吸）
        const drive = streaming
          ? Math.sin(time * 2.3) * 0.24 + Math.sin(time * 3.7 + 0.9) * 0.14
          : critical
            ? Math.sin(time * 3.2) * 0.16
            : Math.sin(time * 1.25) * 0.032
        const omegaT = 7.2
        const zetaT = 0.40
        const accT = -omegaT * omegaT * tiltAngle - 2 * zetaT * omegaT * tiltVel + drive
        tiltVel += accT * dt
        tiltAngle = clamp(tiltAngle + tiltVel * dt, -0.28, 0.28)

        // 1D 浅水波方程（原版参数：c2=380, damp=2.65, restore=26）
        const c2 = 380
        const damp = 2.65
        const restore = 26
        const dx = 1 / (WAVE_NODES - 1)
        const invDx2 = 1 / (dx * dx)

        for (let i = 0; i < WAVE_NODES; i += 1) {
          const hL = i > 0 ? waveH[i - 1] : waveH[i]
          const hR = i < WAVE_NODES - 1 ? waveH[i + 1] : waveH[i]
          const lap = (hL + hR - 2 * waveH[i]) * invDx2 * 0.0038
          const u = (i / (WAVE_NODES - 1)) * 2 - 1
          const sloshForce = -accT * u * 11.5
          const microBreath = Math.sin(time * (streaming ? 3.8 : 1.7) + u * 3.4) * (streaming ? 4.2 : critical ? 3.4 : 0.85)
          nextV[i] = waveV[i] + (c2 * lap - restore * waveH[i] - damp * waveV[i] + sloshForce + microBreath) * dt
        }

        let meanH = 0
        for (let i = 0; i < WAVE_NODES; i += 1) {
          waveV[i] = clamp(nextV[i], -60, 60)
          waveH[i] = clamp(waveH[i] + waveV[i] * dt, -8.5, 8.5)
          meanH += waveH[i]
        }
        meanH /= WAVE_NODES
        for (let i = 0; i < WAVE_NODES; i += 1) waveH[i] -= meanH * 0.35

        // 挂壁湿润留痕
        const slope = Math.tan(tiltAngle) * TUBE_IN_R
        if (slope < -1.2 || waveH[0] < -1.1) wetLeft = Math.min(1, wetLeft + dt * 2.2)
        else wetLeft = Math.max(0, wetLeft - dt * 0.45)
        if (slope > 1.2 || waveH[WAVE_NODES - 1] < -1.1) wetRight = Math.min(1, wetRight + dt * 2.2)
        else wetRight = Math.max(0, wetRight - dt * 0.45)

        // 气泡上升与液面破裂微涟漪（原版黄金节拍，按液位自然丰盈）
        const surfY = getBaseSurfaceY()
        bubbleCooldown -= dt * (streaming ? 2.1 : critical ? 1.85 : 1.0)
        if (bubbleCooldown <= 0) {
          spawnBubble()
          bubbleCooldown = 0.55 + Math.random() * 0.65
        }

        for (let i = bubbles.length - 1; i >= 0; i -= 1) {
          const b = bubbles[i]
          b.y -= b.vy * dt
          b.x = clamp(b.baseX + Math.sin(time * b.wobbleFreq + b.phase) * b.wobbleAmp, -(TUBE_IN_R - 3.5), TUBE_IN_R - 3.5)
          const localSurf = surfY + Math.tan(tiltAngle) * b.x + sampleWave(b.x / TUBE_IN_R)
          if (b.y <= localSurf + 1.2) {
            injectWaveImpulse(b.x / TUBE_IN_R, -4.6 * b.r, 1.8)
            bubbles.splice(i, 1)
          }
        }

        // 流式或活跃态偶尔从管顶滴落液滴
        dropCooldown -= dt * (streaming ? 1.5 : 0.25)
        if (dropCooldown <= 0) {
          spawnDrop()
          dropCooldown = 4.2 + Math.random() * 4.0
        }
        for (let i = drops.length - 1; i >= 0; i -= 1) {
          const d = drops[i]
          d.vy += 320 * dt
          d.y += d.vy * dt
          const localSurf = surfY + Math.tan(tiltAngle) * d.x + sampleWave(d.x / TUBE_IN_R)
          if (d.y >= localSurf) {
            injectWaveImpulse(d.x / TUBE_IN_R, 14.5, 2.2)
            drops.splice(i, 1)
          }
        }
      }

      const step = (dtSec) => {
        const dt = clamp(Number(dtSec || 0.016), 0.001, MAX_FRAME_DT)
        accum += dt
        let guard = 0
        while (accum >= FIXED_DT && guard < 8) {
          stepFixed(FIXED_DT)
          accum -= FIXED_DT
          guard += 1
        }
      }

      // 初始预置 2 颗轻盈气泡，打开就有原版灵动感
      spawnBubble()
      if (initFill >= 0.12) spawnBubble()

      return {
        waveH,
        bubbles,
        drops,
        stardust,
        step,
        sampleWave,
        getBaseSurfaceY,
        injectSlosh,
        injectFingerPoke,
        setTargetFill(next) { targetFill = clamp(Number(next) || 0, 0.035, 0.97) },
        snapFillNow(next) {
          const v = clamp(Number(next) || 0, 0.035, 0.97)
          fill = v
          targetFill = v
        },
        setStreaming(v) { streaming = Boolean(v) },
        setCritical(v) { critical = Boolean(v) },
        getState() {
          return {
            fill,
            targetFill,
            tiltAngle,
            wetLeft,
            wetRight,
            time,
            bubbleCount: bubbles.length,
            dropCount: drops.length,
          }
        },
      }
    }

    function traceCapsule(ctx, cx, rSide, topY, botY, rCorner) {
      const rc = clamp(rCorner, 0, rSide)
      const lX = cx - rSide
      const rX = cx + rSide
      ctx.beginPath()
      ctx.moveTo(lX + rc, topY)
      ctx.lineTo(rX - rc, topY)
      ctx.arcTo(rX, topY, rX, topY + rc, rc)
      ctx.lineTo(rX, botY - rc)
      ctx.arcTo(rX, botY, rX - rc, botY, rc)
      ctx.lineTo(lX + rc, botY)
      ctx.arcTo(lX, botY, lX, botY - rc, rc)
      ctx.lineTo(lX, topY + rc)
      ctx.arcTo(lX, topY, lX + rc, topY, rc)
      ctx.closePath()
    }

    function getTonePalette(tone, isDark, critical) {
      if (critical) {
        return isDark
          ? {
              grad: ['#4c1d06', '#b45309', '#f59e0b', '#fde047'],
              meniscusFill: 'rgba(251, 191, 36, 0.42)',
              meniscusBack: 'rgba(253, 224, 71, 0.48)',
              meniscusFront: 'rgba(255, 243, 196, 0.96)',
              stardust: 'rgba(254, 240, 138, 0.86)',
              tickActive: ['#d97706', '#f59e0b', '#fbbf24'],
              rim: 'rgba(251, 191, 36, 0.62)',
              glow: 'rgba(245, 158, 11, 0.34)',
            }
          : {
              grad: ['#9a3412', '#ea580c', '#f59e0b', '#fbbf24'],
              meniscusFill: 'rgba(234, 88, 12, 0.46)',
              meniscusBack: 'rgba(180, 83, 9, 0.54)',
              meniscusFront: 'rgba(234, 88, 12, 0.96)',
              stardust: 'rgba(255, 251, 235, 0.88)',
              tickActive: ['#c2410c', '#ea580c', '#f59e0b'],
              rim: 'rgba(180, 83, 9, 0.64)',
              glow: 'rgba(234, 88, 12, 0.26)',
            }
      }

      if (tone === 'iris') {
        return isDark
          ? {
              grad: ['#1e1044', '#4c1d95', '#7c3aed', '#c4b5fd'],
              meniscusFill: 'rgba(167, 139, 250, 0.40)',
              meniscusBack: 'rgba(221, 214, 254, 0.48)',
              meniscusFront: 'rgba(237, 233, 254, 0.95)',
              stardust: 'rgba(221, 214, 254, 0.85)',
              tickActive: ['#6d28d9', '#8b5cf6', '#c4b5fd'],
              rim: 'rgba(196, 181, 253, 0.60)',
              glow: 'rgba(139, 92, 246, 0.32)',
            }
          : {
              grad: ['#4c1d95', '#6d28d9', '#8b5cf6', '#a78bfa'],
              meniscusFill: 'rgba(124, 58, 237, 0.46)',
              meniscusBack: 'rgba(91, 33, 182, 0.56)',
              meniscusFront: 'rgba(109, 40, 217, 0.95)',
              stardust: 'rgba(255, 255, 255, 0.88)',
              tickActive: ['#5b21b6', '#7c3aed', '#9333ea'],
              rim: 'rgba(91, 33, 182, 0.62)',
              glow: 'rgba(124, 58, 237, 0.24)',
            }
      }

      if (tone === 'amber') {
        return isDark
          ? {
              grad: ['#3b1b06', '#92400e', '#d97706', '#fbbf24'],
              meniscusFill: 'rgba(245, 158, 11, 0.38)',
              meniscusBack: 'rgba(253, 224, 71, 0.44)',
              meniscusFront: 'rgba(254, 243, 199, 0.94)',
              stardust: 'rgba(253, 230, 138, 0.84)',
              tickActive: ['#b45309', '#d97706', '#fbbf24'],
              rim: 'rgba(251, 191, 36, 0.56)',
              glow: 'rgba(217, 119, 6, 0.28)',
            }
          : {
              grad: ['#78350f', '#b45309', '#d97706', '#f59e0b'],
              meniscusFill: 'rgba(217, 119, 6, 0.46)',
              meniscusBack: 'rgba(146, 64, 14, 0.54)',
              meniscusFront: 'rgba(180, 83, 9, 0.95)',
              stardust: 'rgba(255, 251, 235, 0.88)',
              tickActive: ['#92400e', '#b45309', '#d97706'],
              rim: 'rgba(146, 64, 14, 0.62)',
              glow: 'rgba(217, 119, 6, 0.24)',
            }
      }

      if (tone === 'mono') {
        return isDark
          ? {
              grad: ['#18181b', '#3f3f46', '#71717a', '#d4d4d8'],
              meniscusFill: 'rgba(212, 212, 216, 0.34)',
              meniscusBack: 'rgba(228, 228, 231, 0.42)',
              meniscusFront: 'rgba(244, 244, 245, 0.94)',
              stardust: 'rgba(244, 244, 245, 0.78)',
              tickActive: ['#71717a', '#a1a1aa', '#e4e4e7'],
              rim: 'rgba(212, 212, 216, 0.56)',
              glow: 'rgba(161, 161, 170, 0.24)',
            }
          : {
              grad: ['#27272a', '#52525b', '#71717a', '#a1a1aa'],
              meniscusFill: 'rgba(113, 113, 122, 0.44)',
              meniscusBack: 'rgba(63, 63, 70, 0.52)',
              meniscusFront: 'rgba(39, 39, 42, 0.92)',
              stardust: 'rgba(255, 255, 255, 0.85)',
              tickActive: ['#3f3f46', '#52525b', '#71717a'],
              rim: 'rgba(82, 82, 91, 0.62)',
              glow: 'rgba(82, 82, 91, 0.22)',
            }
      }

      // 默认原版黑曜棱镜钴蓝→天青（Cobalt）
      return isDark
        ? {
            grad: ['#0f173a', '#1b49b2', '#3186ff', '#5cc6fc'],
            meniscusFill: 'rgba(92, 198, 252, 0.40)',
            meniscusBack: 'rgba(176, 224, 255, 0.48)',
            meniscusFront: 'rgba(220, 244, 255, 0.96)',
            stardust: 'rgba(196, 236, 255, 0.86)',
            tickActive: ['#2a6ee8', '#3186ff', '#5cc6fc'],
            rim: 'rgba(172, 204, 248, 0.64)',
            glow: 'rgba(56, 189, 248, 0.34)',
          }
        : {
            grad: ['#1d4ed8', '#2563eb', '#0284c7', '#38bdf8'],
            meniscusFill: 'rgba(2, 132, 199, 0.46)',
            meniscusBack: 'rgba(29, 78, 216, 0.56)',
            meniscusFront: 'rgba(3, 105, 161, 0.96)',
            stardust: 'rgba(255, 255, 255, 0.88)',
            tickActive: ['#1d4ed8', '#2563eb', '#0284c7'],
            rim: 'rgba(30, 64, 175, 0.64)',
            glow: 'rgba(37, 99, 235, 0.24)',
          }
    }

    /**
     * 将物理流体与玻璃试管、动态刻度标尺渲染到 2D Canvas。
     */
    function drawPhysicalVial2D(ctx, phys, opts) {
      const { isDark, accentTone, critical, maxTokens, hoveredSlice } = opts
      const st = phys.getState()
      const pal = getTonePalette(accentTone, isDark, critical)
      const surfBaseY = phys.getBaseSurfaceY()
      const slopeTan = Math.tan(st.tiltAngle)

      ctx.clearRect(0, 0, CSS_W, CSS_H)
      ctx.save()

      // 1. 玻璃外管空气腔体与微弱折射底色
      traceCapsule(ctx, TUBE_X, TUBE_OUT_R, TOP_OUT, FLOOR_OUT, RC_OUT)
      const airGrad = ctx.createLinearGradient(TUBE_X - TUBE_OUT_R, 0, TUBE_X + TUBE_OUT_R, 0)
      if (isDark) {
        airGrad.addColorStop(0, 'rgba(148, 180, 230, 0.14)')
        airGrad.addColorStop(0.22, 'rgba(255, 255, 255, 0.05)')
        airGrad.addColorStop(0.55, 'rgba(10, 15, 28, 0.28)')
        airGrad.addColorStop(1, 'rgba(148, 180, 230, 0.12)')
      } else {
        airGrad.addColorStop(0, 'rgba(30, 64, 175, 0.18)')
        airGrad.addColorStop(0.2, 'rgba(255, 255, 255, 0.42)')
        airGrad.addColorStop(0.5, 'rgba(226, 238, 252, 0.28)')
        airGrad.addColorStop(1, 'rgba(30, 64, 175, 0.16)')
      }
      ctx.fillStyle = airGrad
      ctx.fill()

      // 管顶柔和穹顶反光
      const domeGrad = ctx.createRadialGradient(TUBE_X - 5, TOP_OUT + 5, 1, TUBE_X - 4, TOP_OUT + 6, 15)
      domeGrad.addColorStop(0, isDark ? 'rgba(220, 238, 255, 0.34)' : 'rgba(255, 255, 255, 0.72)')
      domeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = domeGrad
      ctx.fill()

      // 2. 内腔裁剪区：波浪液柱 + 圆柱立体光影 + 动态星尘 + 气泡 + 3D 椭圆弯月面
      ctx.save()
      traceCapsule(ctx, TUBE_X, TUBE_IN_R, TOP_IN, FLOOR_IN, RC_IN)
      ctx.clip()

      const surfaceAtX = (dx) => {
        const u = clamp(dx / TUBE_IN_R, -1, 1)
        // 边缘毛细弯月面轻微上翘（原版 -1.55 * |u|^3）
        return surfBaseY + slopeTan * dx + phys.sampleWave(u) - 1.45 * Math.pow(Math.abs(u), 3)
      }

      // 构建 24 节点波形液柱路径
      const buildWaveSurfacePath = (offsetY = 0) => {
        ctx.beginPath()
        const steps = WAVE_NODES - 1
        for (let i = 0; i <= steps; i += 1) {
          const u = (i / steps) * 2 - 1
          const dx = u * TUBE_IN_R
          const py = surfaceAtX(dx) + offsetY
          if (i === 0) ctx.moveTo(TUBE_X + dx, py)
          else ctx.lineTo(TUBE_X + dx, py)
        }
      }

      // 填充动态波形液柱
      if (surfBaseY < FLOOR_IN - 1) {
        buildWaveSurfacePath(0)
        ctx.lineTo(TUBE_X + TUBE_IN_R, FLOOR_IN + 4)
        ctx.lineTo(TUBE_X - TUBE_IN_R, FLOOR_IN + 4)
        ctx.closePath()

        const liqGrad = ctx.createLinearGradient(TUBE_X, FLOOR_IN, TUBE_X, Math.min(FLOOR_IN - 10, surfBaseY - 4))
        liqGrad.addColorStop(0, pal.grad[0])
        liqGrad.addColorStop(0.36, pal.grad[1])
        liqGrad.addColorStop(0.74, pal.grad[2])
        liqGrad.addColorStop(1, pal.grad[3])
        ctx.fillStyle = liqGrad
        ctx.fill()

        // 圆柱体横向光学折射叠加（中间透亮、两侧深邃）
        const cylGrad = ctx.createLinearGradient(TUBE_X - TUBE_IN_R, 0, TUBE_X + TUBE_IN_R, 0)
        cylGrad.addColorStop(0, isDark ? 'rgba(6, 12, 34, 0.56)' : 'rgba(15, 23, 42, 0.24)')
        cylGrad.addColorStop(0.24, 'rgba(255, 255, 255, 0.14)')
        cylGrad.addColorStop(0.5, isDark ? 'rgba(180, 230, 255, 0.16)' : 'rgba(255, 255, 255, 0.26)')
        cylGrad.addColorStop(0.84, isDark ? 'rgba(8, 16, 42, 0.34)' : 'rgba(15, 23, 42, 0.16)')
        cylGrad.addColorStop(1, isDark ? 'rgba(6, 12, 34, 0.62)' : 'rgba(15, 23, 42, 0.28)')
        ctx.fillStyle = cylGrad
        ctx.fill()

        // 底部焦散荧光光斑
        const botGlow = ctx.createRadialGradient(TUBE_X, FLOOR_IN - 4, 1, TUBE_X, FLOOR_IN - 4, 16)
        botGlow.addColorStop(0, pal.glow)
        botGlow.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = botGlow
        ctx.fillRect(TUBE_X - TUBE_IN_R, FLOOR_IN - 22, TUBE_IN_R * 2, 24)

        // 内部漂浮闪烁星尘微粒（1:1 原版圆柱景深与 6px 网格密度：按真实像素高度分布，低液位清澈、高液位璀璨）
        const fullSpan = Math.max(40, FLOOR_IN - TOP_CH - 5)
        for (const s of phys.stardust) {
          const dx = s.u * (TUBE_IN_R - 3.0)
          const nz = Math.sqrt(Math.max(0.08, 1 - s.u * s.u))
          const localTop = surfaceAtX(dx) + 3.5
          const fracY = (s.v + st.time * s.speed) % 1
          const normY = fracY < 0 ? fracY + 1 : fracY
          const py = FLOOR_IN - 4 - normY * fullSpan
          if (py <= localTop || py >= FLOOR_IN - 3) continue
          const dep = py - localTop
          const twinkle = 0.65 + 0.35 * Math.sin(st.time * 2.1 + s.phase)
          const depthFade = 0.32 + 0.68 * Math.exp(-dep / 54)
          ctx.globalAlpha = clamp(twinkle * depthFade * nz * 0.76, 0, 0.85)
          ctx.fillStyle = pal.stardust
          ctx.beginPath()
          ctx.arc(TUBE_X + dx, py, s.r, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1

        // 实时上升气泡（1:1 原版着色：柔和外光晕 0.40 + 晶莹亮白核心 0.88）
        for (const b of phys.bubbles) {
          const localTop = surfaceAtX(b.x) + 2.5
          if (b.y <= localTop) continue
          const haloR = b.r * 1.75
          const halo = ctx.createRadialGradient(TUBE_X + b.x, b.y, 0.15, TUBE_X + b.x, b.y, haloR)
          halo.addColorStop(0, `rgba(210, 240, 255, ${(b.alpha * 0.45).toFixed(2)})`)
          halo.addColorStop(0.58, pal.meniscusFill)
          halo.addColorStop(1, 'rgba(255, 255, 255, 0)')
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(TUBE_X + b.x, b.y, haloR, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = `rgba(242, 251, 255, ${(b.alpha * 0.88).toFixed(2)})`
          ctx.beginPath()
          ctx.arc(TUBE_X + b.x, b.y, Math.max(0.5, b.r * 0.56), 0, Math.PI * 2)
          ctx.fill()
        }

        // 3D 透视椭圆液面弯月面（贴合实时波浪前后缘）
        const perspY = 3.8
        // 1) 液面椭圆内部半透填充
        ctx.beginPath()
        for (let i = 0; i < WAVE_NODES; i += 1) {
          const u = (i / (WAVE_NODES - 1)) * 2 - 1
          const dx = u * TUBE_IN_R
          const py = surfaceAtX(dx) - perspY * Math.sqrt(Math.max(0, 1 - u * u))
          if (i === 0) ctx.moveTo(TUBE_X + dx, py)
          else ctx.lineTo(TUBE_X + dx, py)
        }
        for (let i = WAVE_NODES - 1; i >= 0; i -= 1) {
          const u = (i / (WAVE_NODES - 1)) * 2 - 1
          const dx = u * TUBE_IN_R
          const py = surfaceAtX(dx) + perspY * Math.sqrt(Math.max(0, 1 - u * u))
          ctx.lineTo(TUBE_X + dx, py)
        }
        ctx.closePath()
        ctx.fillStyle = pal.meniscusFill
        ctx.fill()

        // 2) 后缘柔和轮廓线
        ctx.beginPath()
        for (let i = 0; i < WAVE_NODES; i += 1) {
          const u = (i / (WAVE_NODES - 1)) * 2 - 1
          const dx = u * TUBE_IN_R
          const py = surfaceAtX(dx) - perspY * Math.sqrt(Math.max(0, 1 - u * u))
          if (i === 0) ctx.moveTo(TUBE_X + dx, py)
          else ctx.lineTo(TUBE_X + dx, py)
        }
        ctx.strokeStyle = pal.meniscusBack
        ctx.lineWidth = 0.85
        ctx.stroke()

        // 3) 前缘高光刃线 + 柔和外发光
        ctx.save()
        ctx.beginPath()
        for (let i = 0; i < WAVE_NODES; i += 1) {
          const u = (i / (WAVE_NODES - 1)) * 2 - 1
          const dx = u * TUBE_IN_R
          const py = surfaceAtX(dx) + perspY * Math.sqrt(Math.max(0, 1 - u * u))
          if (i === 0) ctx.moveTo(TUBE_X + dx, py)
          else ctx.lineTo(TUBE_X + dx, py)
        }
        ctx.strokeStyle = pal.meniscusFront
        ctx.lineWidth = 1.35
        ctx.shadowColor = pal.meniscusFront
        ctx.shadowBlur = 5
        ctx.stroke()
        ctx.restore()

        // 悬停右侧「系统/消息/工具」时，在液柱中浮现 3D 高亮分层环
        if (hoveredSlice >= 0 && hoveredSlice <= 2) {
          const ratios = [0.16, 0.60, 0.24]
          const midFrac = hoveredSlice === 0 ? 0.08 : hoveredSlice === 1 ? 0.46 : 0.88
          const ringY = FLOOR_IN - Math.max(12, FLOOR_IN - surfBaseY) * midFrac
          ctx.save()
          ctx.strokeStyle = isDark ? 'rgba(220, 244, 255, 0.90)' : 'rgba(255, 255, 255, 0.95)'
          ctx.lineWidth = 1.25
          ctx.beginPath()
          ctx.ellipse(TUBE_X, ringY, TUBE_IN_R - 1.4, 3.0, 0, 0, Math.PI)
          ctx.stroke()
          ctx.restore()
          void ratios
        }
      }

      // 管壁湿润余光（晃动后在液面上方留下的液膜微光）
      if (st.wetLeft > 0.02) {
        const h = st.wetLeft * 36
        const wg = ctx.createLinearGradient(0, surfBaseY, 0, surfBaseY - h)
        wg.addColorStop(0, pal.meniscusFill)
        wg.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = wg
        ctx.fillRect(TUBE_X - TUBE_IN_R, surfBaseY - h, 2.2, h)
      }
      if (st.wetRight > 0.02) {
        const h = st.wetRight * 36
        const wg = ctx.createLinearGradient(0, surfBaseY, 0, surfBaseY - h)
        wg.addColorStop(0, pal.meniscusFill)
        wg.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = wg
        ctx.fillRect(TUBE_X + TUBE_IN_R - 2.2, surfBaseY - h, 2.2, h)
      }

      // 顶部坠落水滴
      for (const d of phys.drops) {
        ctx.fillStyle = pal.meniscusFront
        ctx.beginPath()
        ctx.ellipse(TUBE_X + d.x, d.y, d.r * 0.72, d.r * 1.18, 0, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore() // 结束内腔裁剪

      // 3. 玻璃左侧纵向弧面强高光条 & 右侧细微边缘反光
      const glareX = TUBE_X - TUBE_OUT_R * 0.68
      const glareGrad = ctx.createLinearGradient(0, TOP_OUT + 14, 0, FLOOR_OUT - 14)
      glareGrad.addColorStop(0, 'rgba(255, 255, 255, 0)')
      glareGrad.addColorStop(0.16, isDark ? 'rgba(220, 238, 255, 0.36)' : 'rgba(255, 255, 255, 0.74)')
      glareGrad.addColorStop(0.84, isDark ? 'rgba(200, 226, 255, 0.22)' : 'rgba(255, 255, 255, 0.56)')
      glareGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = glareGrad
      ctx.fillRect(glareX, TOP_OUT + 14, 2.1, FLOOR_OUT - TOP_OUT - 28)

      const rightGlareX = TUBE_X + TUBE_OUT_R * 0.74
      ctx.fillStyle = isDark ? 'rgba(180, 210, 250, 0.14)' : 'rgba(255, 255, 255, 0.38)'
      ctx.fillRect(rightGlareX, TOP_OUT + 22, 1.0, FLOOR_OUT - TOP_OUT - 44)

      // 4. 玻璃外壳双层棱镜描边
      traceCapsule(ctx, TUBE_X, TUBE_OUT_R, TOP_OUT, FLOOR_OUT, RC_OUT)
      ctx.strokeStyle = pal.rim
      ctx.lineWidth = critical ? 1.35 : 1.1
      ctx.stroke()

      // 5. 右侧实时点亮刻度标尺（与原版 vial-core dSc 对齐）
      const tickX = TUBE_X + TUBE_OUT_R + 3.2
      const hCh = BOT_CH - TOP_CH
      ctx.font = '500 9.5px Inter, system-ui, "Segoe UI", sans-serif'
      ctx.textBaseline = 'middle'

      for (const sf of [0.125, 0.375, 0.625, 0.875]) {
        ctx.fillStyle = isDark ? 'rgba(168, 190, 224, 0.20)' : 'rgba(30, 41, 59, 0.24)'
        ctx.fillRect(tickX, Math.round(BOT_CH - sf * hCh) - 0.5, 2.2, 0.9)
      }

      const majorFracs = [0.25, 0.5, 0.75]
      for (let i = 0; i < 3; i += 1) {
        const frac = majorFracs[i]
        const ty = Math.round(BOT_CH - frac * hCh)
        const reached = st.fill >= frac - 0.012
        if (reached) {
          ctx.fillStyle = pal.glow
          ctx.fillRect(tickX - 0.6, ty - 1.4, 5.2, 2.8)
        }
        ctx.fillStyle = reached
          ? pal.tickActive[i]
          : (isDark ? 'rgba(172, 194, 228, 0.32)' : 'rgba(30, 41, 59, 0.38)')
        ctx.fillRect(tickX, ty - 0.5, 3.8, 1.1)

        ctx.fillStyle = reached
          ? (isDark ? 'rgba(232, 242, 255, 0.92)' : 'rgba(15, 23, 42, 0.92)')
          : (isDark ? 'rgba(148, 163, 184, 0.62)' : 'rgba(30, 41, 59, 0.58)')
        ctx.fillText(fmtTickTokens(maxTokens * frac), tickX + 5.5, ty + 0.4)
      }

      ctx.restore()
    }

    /**
     * 挂载输入框下方三按钮统一的实体玻璃试管浮层。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     * @param {object} telemetryCtrl 遥测控制器。
     */
    function mountContextVial(doc, prefsCtrl, telemetryCtrl) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)

      let isOpen = false
      let pinned = false
      let hoverTimer = null
      let scanTimer = null
      let rafId = 0
      let lastFrameMs = 0
      let hoveredSlice = -1
      let lastActiveTrigger = null
      let boundButtons = []
      let disposed = false
      let lastPtr = null
      let latestSnap = readComposerContextSnapshot(doc, telemetryCtrl?.getSnapshot?.() || null)

      const phys = createWaterVialPhysics({
        fill: Math.max(0.04, (latestSnap.percent || 0) / 100),
        streaming: latestSnap.streaming,
        critical: (latestSnap.percent || 0) >= 75,
      })

      const el = (tag, cls, text) => {
        const node = doc.createElement(tag)
        if (cls) node.className = cls
        if (text !== undefined) node.textContent = text
        return node
      }

      // 一次性构建持久 DOM 骨架（避免数据刷新销毁 Canvas 导致物理动画中断）
      const popover = doc.createElement('section')
      popover.id = 'op-context-vial-popover'
      popover.setAttribute('data-open', '0')
      popover.setAttribute('aria-hidden', 'true')
      popover.setAttribute('role', 'dialog')
      popover.setAttribute('aria-label', '黑曜棱镜上下文窗口实体试管')

      const layout = el('div', 'op-vial-layout')

      // 左栏：实体玻璃试管舱（2D Canvas 物理流体）
      const chamber = el('div', 'op-vial-chamber')
      const capRow = el('div', 'op-vial-cap-row')
      capRow.appendChild(el('span', 'op-vial-cap-label', 'CTX'))
      const capPctEl = el('span', 'op-vial-cap-pct', '0%')
      capRow.appendChild(capPctEl)
      chamber.appendChild(capRow)

      const stage = el('div', 'op-vial-stage')
      const canvas = doc.createElement('canvas')
      canvas.className = 'op-vial-canvas'
      canvas.width = CSS_W
      canvas.height = CSS_H
      canvas.setAttribute('aria-label', '实体玻璃试管液位可视化')
      stage.appendChild(canvas)
      chamber.appendChild(stage)

      const pokeHint = el('div', 'op-vial-poke-hint', '轻戳可晃动液面')
      chamber.appendChild(pokeHint)
      layout.appendChild(chamber)

      // 右栏：上下文窗口 + 缓存命中 + 会话节奏
      const main = el('div', 'op-vial-main')
      const head = el('div', 'op-vm-head')
      head.appendChild(el('span', 'op-vm-title', '上下文窗口'))
      const badge = el('span', 'op-vm-badge')
      badge.appendChild(el('span', 'op-vm-badge-dot'))
      const badgeTextEl = el('span', '', '实体试管')
      badge.appendChild(badgeTextEl)
      head.appendChild(badge)
      main.appendChild(head)

      const hero = el('div', 'op-ctx-hero')
      const heroLeft = el('div')
      const pctBigEl = el('span', 'op-ctx-pct-big', '0%')
      const pctSubEl = el('span', 'op-ctx-sub', '已用 · 100% 剩余')
      heroLeft.appendChild(pctBigEl)
      heroLeft.appendChild(pctSubEl)
      hero.appendChild(heroLeft)
      const ratioEl = el('span', 'op-ctx-ratio', '~0 / 1M')
      hero.appendChild(ratioEl)
      main.appendChild(hero)

      const modelLine = el('div', 'op-ctx-model')
      modelLine.appendChild(el('span', 'op-ctx-model-dot'))
      const modelNameEl = el('span', '', '当前模型')
      modelLine.appendChild(modelNameEl)
      main.appendChild(modelLine)

      const bar = el('div', 'op-ctx-bar')
      const segSys = el('div', 'op-ctx-seg-sys')
      const segMsg = el('div', 'op-ctx-seg-msg')
      const segTool = el('div', 'op-ctx-seg-tool')
      bar.appendChild(segSys)
      bar.appendChild(segMsg)
      bar.appendChild(segTool)
      main.appendChild(bar)

      const legend = el('div', 'op-ctx-legend')
      const legendItems = [
        [0, '#2563eb', '系统'],
        [1, '#3b82f6', '消息'],
        [2, '#67e8f9', '工具'],
      ]
      for (const [idx, color, label] of legendItems) {
        const sp = el('span', 'op-ctx-legend-item')
        const dot = el('i')
        dot.style.background = color
        sp.appendChild(dot)
        sp.appendChild(el('span', '', label))
        sp.addEventListener('pointerenter', () => { hoveredSlice = idx; drawOnce() })
        sp.addEventListener('pointerleave', () => { hoveredSlice = -1; drawOnce() })
        legend.appendChild(sp)
      }
      main.appendChild(legend)

      // 缓存命中卡片
      const cacheCard = el('div', 'op-cache-card')
      const cacheLabel = el('div', 'op-cache-label')
      cacheLabel.appendChild(el('span', '', '缓存命中 · 本会话'))
      const sessionTokEl = el('span', '', '')
      cacheLabel.appendChild(sessionTokEl)
      cacheCard.appendChild(cacheLabel)

      const cacheBody = el('div')
      const cacheValEl = el('span', 'op-cache-val', '—')
      const cacheAvgEl = el('span', 'op-cache-avg', '')
      cacheBody.appendChild(cacheValEl)
      cacheBody.appendChild(cacheAvgEl)
      cacheCard.appendChild(cacheBody)
      main.appendChild(cacheCard)

      // 会话节奏 / 输出速度卡片
      const actCard = el('div', 'op-cache-card')
      const actLabel = el('div', 'op-cache-label')
      actLabel.appendChild(el('span', '', '会话节奏与速度'))
      const actStateTag = el('span', 'op-ctx-stream-tag', '')
      actLabel.appendChild(actStateTag)
      actCard.appendChild(actLabel)
      const actValEl = el('div', 'op-ctx-activity-val', '—')
      actCard.appendChild(actValEl)
      main.appendChild(actCard)

      const foot = el('div', 'op-vm-foot')
      const footLeftEl = el('span', '', '悬停预览 · 点击固定')
      const footRightEl = el('span', '', '三项统计统一视图')
      foot.appendChild(footLeftEl)
      foot.appendChild(footRightEl)
      main.appendChild(foot)

      layout.appendChild(main)
      popover.appendChild(layout)
      doc.body.appendChild(popover)

      const ctx2d = typeof canvas.getContext === 'function' ? (() => {
        try { return canvas.getContext('2d') } catch { return null }
      })() : null

      function safeClearTimer() {
        if (hoverTimer && typeof clearTimeout === 'function') clearTimeout(hoverTimer)
        hoverTimer = null
      }

      function isMotionReduced() {
        if (prefsCtrl.get().reducedMotion) return true
        try { return Boolean(win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) } catch { return false }
      }

      function resolveRenderStyle() {
        const prefs = prefsCtrl.get()
        const effTheme = doc.body?.getAttribute?.('data-op-effective-theme')
        const isDark = effTheme ? effTheme !== 'light' : true
        const tone = prefs.accentTone === 'follow'
          ? (prefs.palette === 'warm' ? 'amber' : 'cobalt')
          : (prefs.accentTone || 'cobalt')
        return {
          isDark,
          accentTone: tone,
          critical: (latestSnap.percent || 0) >= 75,
          maxTokens: latestSnap.contextWindow || 1_000_000,
          hoveredSlice,
        }
      }

      function drawOnce() {
        if (!ctx2d || disposed) return
        const dpr = Math.min(2, Number(win?.devicePixelRatio) || 1)
        const targetW = Math.round(CSS_W * dpr)
        const targetH = Math.round(CSS_H * dpr)
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW
          canvas.height = targetH
        }
        ctx2d.setTransform?.(dpr, 0, 0, dpr, 0, 0)
        drawPhysicalVial2D(ctx2d, phys, resolveRenderStyle())
      }

      function stopLoop() {
        if (rafId && win?.cancelAnimationFrame) win.cancelAnimationFrame(rafId)
        rafId = 0
        lastFrameMs = 0
      }

      function tick(now) {
        rafId = 0
        if (disposed || !isOpen) return
        if (doc.hidden || doc.body?.getAttribute?.('data-op-win-blur') === '1') {
          lastFrameMs = 0
          return
        }
        const dt = lastFrameMs ? (now - lastFrameMs) / 1000 : 0.016
        lastFrameMs = now
        if (!isMotionReduced()) {
          phys.step(dt)
        }
        drawOnce()
        if (!isMotionReduced() && win?.requestAnimationFrame) {
          rafId = win.requestAnimationFrame(tick)
        }
      }

      function startLoop() {
        if (disposed || !isOpen || !ctx2d) return
        drawOnce()
        if (isMotionReduced()) return
        if (!rafId && win?.requestAnimationFrame) {
          lastFrameMs = 0
          rafId = win.requestAnimationFrame(tick)
        }
      }

      // 试管画布交互：划过激起涟漪，点击轻戳晃动
      canvas.addEventListener('pointermove', (ev) => {
        const r = canvas.getBoundingClientRect?.()
        if (!r || !r.width) return
        const rx = ev.clientX - r.left
        const ry = ev.clientY - r.top
        if (lastPtr) {
          const nx = (rx - TUBE_X) / TUBE_IN_R
          const ny = (ry - TOP_CH) / (BOT_CH - TOP_CH)
          phys.injectFingerPoke(nx, ny, clamp(ev.clientX - lastPtr.cx, -24, 24), clamp(ev.clientY - lastPtr.cy, -24, 24))
        }
        lastPtr = { cx: ev.clientX, cy: ev.clientY }
      })
      canvas.addEventListener('pointerdown', (ev) => {
        const r = canvas.getBoundingClientRect?.()
        const rx = r ? ev.clientX - r.left : TUBE_X
        const nx = (rx - TUBE_X) / TUBE_IN_R
        phys.injectSlosh(nx >= 0 ? 1.35 : -1.35)
        phys.injectFingerPoke(nx, 0.35, (Math.random() - 0.5) * 10, -8)
      })
      canvas.addEventListener('pointerleave', () => { lastPtr = null })

      /** 将浮层稳稳居中停靠在三个统计按钮共同的包围盒正上方，避免滑过不同按钮时左右跳动。 */
      function positionAboveBar(fallbackBtn) {
        const vw = win?.innerWidth || 1280
        const vh = win?.innerHeight || 800
        const popW = 468
        const rects = boundButtons
          .map((b) => b.getBoundingClientRect?.())
          .filter((r) => r && r.width > 0 && r.height > 0)

        if (!rects.length && fallbackBtn) {
          const r = fallbackBtn.getBoundingClientRect?.()
          if (r && r.width > 0) rects.push(r)
        }
        if (!rects.length) {
          popover.style.left = `${Math.max(12, Math.round((vw - popW) / 2))}px`
          popover.style.bottom = '46px'
          return
        }
        const minL = Math.min(...rects.map((r) => r.left))
        const maxR = Math.max(...rects.map((r) => r.right))
        const minT = Math.min(...rects.map((r) => r.top))
        const centerX = (minL + maxR) / 2
        const left = Math.max(12, Math.min(vw - popW - 12, Math.round(centerX - popW / 2)))
        const bottom = Math.max(18, Math.round(vh - minT + 12))
        popover.style.left = `${left}px`
        popover.style.bottom = `${bottom}px`
      }

      function updateContent(triggerEl) {
        if (disposed) return
        latestSnap = readComposerContextSnapshot(doc, telemetryCtrl?.getSnapshot?.() || null)
        positionAboveBar(triggerEl || latestSnap.triggerBtn)

        const pct = latestSnap.percent
        const fillVal = pct <= 0 ? 0.045 : clamp(pct / 100, 0.06, 0.97)
        phys.setStreaming(latestSnap.streaming)
        phys.setCritical(pct >= 75)
        if (isMotionReduced()) phys.snapFillNow(fillVal)
        else phys.setTargetFill(fillVal)

        capPctEl.textContent = `${pct}%`
        pctBigEl.textContent = `${pct}%`
        pctSubEl.textContent = `已用 · ${Math.max(0, 100 - pct)}% 剩余`
        ratioEl.textContent = `~${fmtK(latestSnap.usedTokens)} / ${fmtK(latestSnap.contextWindow)}`
        modelNameEl.textContent = latestSnap.modelName
        badgeTextEl.textContent = pct >= 75 ? '高水位警戒' : '实体试管'
        badge.setAttribute('data-critical', pct >= 75 ? '1' : '0')

        if (pct > 0) {
          const sysW = Math.max(2, pct * 0.16)
          const toolW = Math.max(2, pct * 0.24)
          const msgW = Math.max(2, pct - sysW - toolW)
          segSys.style.width = `${sysW}%`
          segMsg.style.width = `${msgW}%`
          segTool.style.width = `${toolW}%`
        } else {
          segSys.style.width = '0%'
          segMsg.style.width = '0%'
          segTool.style.width = '0%'
        }

        sessionTokEl.textContent = latestSnap.sessionTokText || ''
        cacheValEl.textContent = latestSnap.cacheHitText
        cacheAvgEl.textContent = latestSnap.usageText || '读取宿主实时统计'

        if (latestSnap.activityText) {
          actCard.hidden = false
          actValEl.textContent = latestSnap.activityText
          actStateTag.textContent = latestSnap.streaming ? '● 输出中' : ''
        } else {
          actCard.hidden = true
        }

        footLeftEl.textContent = pinned ? '已固定 · 点击外部或 Esc 淡出' : '悬停预览 · 点击固定'
        drawOnce()
      }

      function markActiveTrigger(btn) {
        for (const b of boundButtons) {
          b.removeAttribute?.('data-op-ctx-active')
        }
        if (btn && isOpen) btn.setAttribute?.('data-op-ctx-active', '1')
      }

      function setOpen(next) {
        isOpen = !!next
        popover.setAttribute('data-open', isOpen ? '1' : '0')
        popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
        if (isOpen) {
          startLoop()
        } else {
          stopLoop()
          markActiveTrigger(null)
        }
      }

      function show(triggerEl) {
        safeClearTimer()
        const wasOpen = isOpen
        const prevTrigger = lastActiveTrigger
        lastActiveTrigger = triggerEl || lastActiveTrigger
        updateContent(triggerEl)
        if (!wasOpen) {
          // 打开浮层瞬间注入优雅的入场轻晃
          if (!isMotionReduced()) phys.injectSlosh(0.85)
          setOpen(true)
        } else if (triggerEl && prevTrigger && triggerEl !== prevTrigger && !isMotionReduced()) {
          // 鼠标在三个统计按钮之间横向切换时注入一缕细微顺向轻晃
          const prevIdx = boundButtons.indexOf(prevTrigger)
          const nextIdx = boundButtons.indexOf(triggerEl)
          const dir = nextIdx >= prevIdx ? 1 : -1
          phys.injectSlosh(dir * 0.34)
        }
        markActiveTrigger(triggerEl || lastActiveTrigger)
      }

      function hide() {
        safeClearTimer()
        pinned = false
        if (isOpen) setOpen(false)
      }

      const onBtnLeave = () => {
        safeClearTimer()
        if (!pinned && typeof setTimeout === 'function') {
          hoverTimer = setTimeout(hide, 210)
        }
      }

      // 为每个绑定的统计按钮保存独立处理器，卸载时完整移除
      const handlerMap = new Map()

      function unbindAll() {
        for (const [btn, h] of handlerMap.entries()) {
          btn.removeEventListener('pointerenter', h.onEnter)
          btn.removeEventListener('pointerleave', h.onLeave)
          btn.removeEventListener('click', h.onClickCapture, true)
          btn.removeAttribute?.('data-op-ctx-enhanced')
          btn.removeAttribute?.('data-op-ctx-active')
        }
        handlerMap.clear()
        boundButtons = []
      }

      function syncBind() {
        if (disposed) return
        if (prefsCtrl.get().telemetryPill === false) {
          unbindAll()
          hide()
          return
        }
        const found = findHostComposerStatButtons(doc)
        const same = found.length === boundButtons.length && found.every((b, idx) => b === boundButtons[idx])
        if (same) {
          if (isOpen && found.length) updateContent(lastActiveTrigger)
          return
        }

        unbindAll()
        if (!found.length) {
          hide()
          return
        }
        boundButtons = found
        for (const btn of found) {
          const h = {
            onEnter: () => show(btn),
            onLeave: onBtnLeave,
            onClickCapture: (ev) => {
              if (disposed || prefsCtrl.get().telemetryPill === false) return
              ev.preventDefault?.()
              ev.stopImmediatePropagation?.()
              if (pinned && lastActiveTrigger === btn) {
                hide()
              } else {
                pinned = true
                show(btn)
              }
            },
          }
          handlerMap.set(btn, h)
          btn.setAttribute?.('data-op-ctx-enhanced', '1')
          btn.addEventListener('pointerenter', h.onEnter)
          btn.addEventListener('pointerleave', h.onLeave)
          btn.addEventListener('click', h.onClickCapture, true)
        }
      }

      const onDocDown = (ev) => {
        if (!isOpen) return
        const insideTrigger = boundButtons.some((b) => b.contains?.(ev.target))
        if (!popover.contains(ev.target) && !insideTrigger) {
          hide()
        }
      }
      const onKeyDown = (ev) => {
        if (ev.key === 'Escape' && isOpen) hide()
      }
      const onWinFocus = () => {
        if (isOpen) startLoop()
      }
      const onWinBlur = () => stopLoop()

      popover.addEventListener('pointerenter', () => safeClearTimer())
      popover.addEventListener('pointerleave', onBtnLeave)
      doc.addEventListener?.('pointerdown', onDocDown, true)
      doc.addEventListener?.('keydown', onKeyDown)
      win?.addEventListener?.('focus', onWinFocus)
      win?.addEventListener?.('blur', onWinBlur)

      const unsubPrefs = prefsCtrl.subscribe(() => {
        syncBind()
        if (isOpen) drawOnce()
      })
      syncBind()

      if (win?.setInterval) {
        scanTimer = win.setInterval(() => {
          if (!doc.hidden) syncBind()
        }, 1000)
      }

      function dispose() {
        if (disposed) return
        disposed = true
        safeClearTimer()
        stopLoop()
        if (scanTimer && win?.clearInterval) win.clearInterval(scanTimer)
        unbindAll()
        unsubPrefs()
        doc.removeEventListener?.('pointerdown', onDocDown, true)
        doc.removeEventListener?.('keydown', onKeyDown)
        win?.removeEventListener?.('focus', onWinFocus)
        win?.removeEventListener?.('blur', onWinBlur)
        popover.remove()
      }

      return { show, hide, dispose, getPhysics: () => phys }
    }

    /* === model-picker.js === */
    /**
     * 黑曜棱镜模型选择器（极简三来源分组 + 官方正版矢量 Logo）与原版 22 粒子加速星场物理滑块。
     * - 分组标题不加图标，保持极简清爽
     * - 模型前采用官方正版 DeepSeek 鲸鱼 / Qwen / Kimi 几何徽标
     * - 滑块移植原版 effortSlider.js 算法：三锚点 RGB 连续颜色插值 + 22 颗黄金比例星尘（等级越高粒子越多、速度越快）+ rAF 匀变速物理追赶
     */

    const MODELS_META_URL = '/dsh-obsidian-prism/models-meta'

    const EFFORT_EN_LABELS = {
      off: 'Off',
      minimal: 'Minimal',
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      xhigh: 'XHigh',
      max: 'Max',
    }

    const EFFORT_ZH_SHORT = {
      off: '关',
      minimal: '微',
      low: '低',
      medium: '中',
      high: '高',
      xhigh: '超高',
      max: '极高',
    }

    /** DeepSeek 官方原版 FishLogo 矢量路径（摘自宿主 @deepseek-ai/dsh-web-frontend）。 */
    const OFFICIAL_DEEPSEEK_FISH_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z'

    /** Qwen 通义千问官方正版矢量路径（lobe-icons 标准版）。 */
    const OFFICIAL_QWEN_PATH = 'M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z'

    /** 原版 effortSlider.js 的 22 颗黄金比例星尘粒子元数据。 */
    const STAR_PARTICLES = (() => {
      const count = 22
      const phi = 0.6180339887498949
      const hash = (idx, seed) => ((((idx + 1) * seed * 2654435761) % 4294967296) >>> 8) % 1000 / 1000
      const items = []
      const order = []
      for (let i = 0; i < count; i += 1) {
        items.push({
          id: i,
          y: 0,
          phase: ((i + 1) * phi) % 1,
          brightness: Number((0.5 + 0.5 * hash(i, 61)).toFixed(3)),
          jitter: 1 - 0.08 + 0.16 * hash(i, 29),
          phaseOffset: hash(i, 53) * 0.03,
        })
        order.push(i)
      }
      order.sort((a, b) => items[a].phase - items[b].phase)
      const slots = [10, 21, 1, 8, 19, 6, 17, 4, 15, 2, 13, 20, 0, 11, 18, 9, 16, 7, 14, 5, 12, 3]
      for (let r = 0; r < count; r += 1) {
        items[order[r]].y = Number((8 + (slots[r] / (count - 1)) * 84).toFixed(2))
      }
      return Object.freeze(items)
    })()

    const clamp01 = (v) => (!Number.isFinite(v) || v <= 0 ? 0 : v >= 1 ? 1 : v)

    function parseHexRgb(hex) {
      const n = parseInt(String(hex || '').replace(/^#/, ''), 16)
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    }

    /** 连续线性插值两个 Hex 颜色（移植自原版 Ih 函数）。 */
    function lerpHex(hexA, hexB, t) {
      const k = clamp01(t)
      const a = parseHexRgb(hexA)
      const b = parseHexRgb(hexB)
      const ch = (i) => Math.round(a[i] + (b[i] - a[i]) * k)
      return '#' + ((1 << 24) | (ch(0) << 16) | (ch(1) << 8) | ch(2)).toString(16).slice(1)
    }

    /**
     * 计算原版星场滑块在进度 p (0..1) 下的连续梯度色、能量、可见星尘数与飞行速度。
     * 思考程度越高：颜色从 #4d93f8 -> #9333ea -> #4c1d95 自然拉幕演变，星尘数量越多，飞行与扫光速度越快。
     */
    function computeStarfieldParams(p, energyStart = 0) {
      const pos = clamp01(p)
      const start = clamp01(energyStart)
      const mid = (start + 1) / 2
      const energy = pos <= start || start >= 1 ? 0 : clamp01((pos - start) / (1 - start))

      // 末端色实时连续插值（与原版 bf 函数一致）
      let endColor
      if (pos <= start + 1e-6) {
        endColor = '#4d93f8'
      } else if (pos <= mid + 1e-6) {
        endColor = lerpHex('#4d93f8', '#9333ea', (pos - start) / Math.max(1e-6, mid - start))
      } else {
        endColor = lerpHex('#9333ea', '#4c1d95', (pos - mid) / Math.max(1e-6, 1 - mid))
      }

      // 多段连续渐变背景（与原版 Yl 函数一致，零跳变）
      let fillBg
      if (pos <= 0.001 && start > 0) {
        fillBg = 'linear-gradient(90deg, #334155 0%, #475569 100%)'
      } else if (pos <= start + 1e-6) {
        fillBg = '#4d93f8'
      } else {
        const sb = start > 0 ? Math.round((start / pos) * 100) : 0
        const prefix = `linear-gradient(90deg, #4d93f8 0%,${sb > 0 ? ` #4d93f8 ${sb}%,` : ''}`
        fillBg = pos <= mid + 1e-6
          ? `${prefix} ${endColor} 100%)`
          : `${prefix} #9333ea ${Math.round((mid / pos) * 100)}%, ${endColor} 100%)`
      }

      // 速度倍率与周期：越高思考程度速度越快（0.35x -> 2.0x）
      const speed = Math.min(2.0, Math.max(0.35, 2.0 * energy))
      const baseDurationSec = (1.5 * 2.0) / speed   // Low ~7.5s -> Med ~3.0s -> High ~2.0s -> Max ~1.5s
      const sweepDurationSec = 4.2 - 2.6 * energy   // Low ~3.8s -> Max ~1.6s
      const visibleStars = Math.round(energy * STAR_PARTICLES.length)
      const starsOpacity = energy <= 0 ? 0 : Number((0.6 + 0.4 * energy).toFixed(3))
      const labelColor = energy <= 0 ? '#94a3b8' : lerpHex('#4d93f8', '#a78bfa', energy)

      return {
        energy,
        fillBg,
        endColor,
        speed,
        baseDurationSec,
        sweepDurationSec,
        visibleStars,
        starsOpacity,
        labelColor,
      }
    }

    /** 将上下文窗口整数格式化为紧凑标签（如 1M / 128K）。 */
    function formatContextWindow(tokens) {
      const n = Number(tokens)
      if (!Number.isFinite(n) || n <= 0) return ''
      if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`
      if (n >= 1_000) return `${Math.round(n / 1_000)}K`
      return String(n)
    }

    /** 根据 Provider ID 及后端 baseURL 映射匹配对应的实时余额显示。 */
    function matchProviderBalance(providerId, telemetrySnap) {
      if (!telemetrySnap?.sources) return ''
      const key = resolveProviderBalanceKey(providerId, telemetrySnap)
      const total = key && telemetrySnap.sources[key]?.total
      return total ? `¥${total}` : ''
    }

    /** 将 Provider ID（优先结合后端 baseURL 来源映射）归类到规范的分组元数据。 */
    function classifyProviderGroup(providerId, telemetrySnap = null) {
      const id = String(providerId || '').toLowerCase()
      const key = resolveProviderBalanceKey(id, telemetrySnap)
      if (key === 'aliyun') {
        return { key: 'aliyun', label: '阿里云 · 千问', order: 2 }
      }
      if (key === 'kimi') {
        return { key: 'kimi', label: 'Kimi (Moonshot)', order: 3 }
      }
      if (key === 'deepseek') {
        return { key: 'deepseek', label: 'DeepSeek 官方', order: 1 }
      }
      return { key: id || 'other', label: providerId || '其他模型源', order: 9 }
    }

    /** 将平铺模型列表按来源分组并排序。 */
    function groupModelsBySource(models, telemetrySnap) {
      const map = new Map()
      for (const m of models) {
        const meta = classifyProviderGroup(m.providerId, telemetrySnap)
        if (!map.has(meta.key)) {
          map.set(meta.key, {
            ...meta,
            balance: matchProviderBalance(m.providerId, telemetrySnap),
            models: [],
          })
        }
        const g = map.get(meta.key)
        if (!g.balance) g.balance = matchProviderBalance(m.providerId, telemetrySnap)
        g.models.push(m)
      }
      return [...map.values()].sort((a, b) => a.order - b.order)
    }

    /** 将宿主思考深度文本归一化为标准档位键。 */
    function normalizeEffortKey(text) {
      const s = String(text || '').trim().toLowerCase()
      if (!s) return ''
      if (s === 'off' || s === 'none' || s.includes('关闭') || s === '关') return 'off'
      if (s.includes('minimal') || s.includes('极低')) return 'minimal'
      if (s === 'low' || s === '低') return 'low'
      if (s === 'medium' || s === 'med' || s === '中') return 'medium'
      if (s.includes('xhigh') || s.includes('extra') || s.includes('超高')) return 'xhigh'
      if (s === 'max' || s.includes('最大') || s.includes('极高')) return 'max'
      if (s === 'high' || s === '高') return 'high'
      return s
    }

    /** 根据模型品牌返回官方正版矢量 Logo SVG。 */
    function resolveVendorLogoSvg(modelIdOrName, providerId = '') {
      const m = String(modelIdOrName || '').toLowerCase()
      const p = String(providerId || '').toLowerCase()

      // 1. DeepSeek 官方正版鲸鱼 FishLogo
      if (m.includes('deepseek') || (!m && p.includes('deepseek'))) {
        return `<svg width="17" height="13" viewBox="0 0 23.16 17.04" fill="none" aria-hidden="true">
          <path d="${OFFICIAL_DEEPSEEK_FISH_PATH}" fill="#4D6BFE"/>
        </svg>`
      }

      // 2. Kimi 官方极简几何 K 标（锐利几何笔画 + 标志性青蓝圆点）
      if (m.includes('kimi') || m.includes('moonshot') || (!m && (p.includes('kimi') || p.includes('moonshot')))) {
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 4.2h3.1v15.6H5V4.2Zm4.6 7.5 6.4-7.5h3.8l-6.6 7.4 7 8.2h-3.9l-6.7-8.1Z" fill="#E2E8F0"/>
          <circle cx="18.2" cy="5.4" r="2.1" fill="#38BDF8"/>
        </svg>`
      }

      // 3. 通义千问 Qwen 官方正版矢量标
      if (m.includes('qwen') || m.includes('qwq')) {
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="${OFFICIAL_QWEN_PATH}" fill="#7C5CFF" fill-rule="nonzero"/>
        </svg>`
      }

      // 4. Claude 官方星爆标
      if (m.includes('claude')) {
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5v19M2.5 12h19M5.2 5.2l13.6 13.6M18.8 5.2L5.2 18.8M8.3 3.3l7.4 17.4M20.7 8.3L3.3 15.7" stroke="#D97757" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`
      }

      // 5. Gemini 弧星标
      if (m.includes('gemini')) {
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2c.7 5.5 4.5 9.3 10 10-5.5.7-9.3 4.5-10 10-.7-5.5-4.5-9.3-10-10 5.5-.7 9.3-4.5 10-10Z" fill="#60A5FA"/>
        </svg>`
      }

      // 6. OpenAI / GPT
      if (m.includes('gpt') || m.includes('codex') || /\bo[134]\b/.test(m)) {
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" stroke="#10B981" stroke-width="1.8"/>
          <path d="M12 5.5l5.6 3.2v6.5L12 18.5l-5.6-3.3V8.7L12 5.5Z" stroke="#34D399" stroke-width="1.5"/>
        </svg>`
      }

      return `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 1.5L9.7 6.3L14.5 8L9.7 9.7L8 14.5L6.3 9.7L1.5 8L6.3 6.3L8 1.5Z" fill="#60A5FA"/>
      </svg>`
    }

    function findHostModelTrigger(doc) {
      return doc.querySelector?.('[data-composer-card] button[aria-haspopup="menu"]:has([data-provider-id][data-model-id])')
        || doc.querySelector?.('[data-composer-card] button[aria-haspopup="menu"]')
    }

    function readCurrentHostSelection(doc) {
      const trigger = findHostModelTrigger(doc)
      const labelNode = trigger?.querySelector?.('[data-provider-id][data-model-id]')
        || doc.querySelector?.('[data-provider-id][data-model-id]')
      const providerId = labelNode?.getAttribute?.('data-provider-id') || ''
      const modelId = labelNode?.getAttribute?.('data-model-id') || ''
      const modelName = (labelNode?.textContent || '').trim() || modelId
      let effortKey = ''
      const title = trigger?.getAttribute?.('title') || ''
      const m = title.split('·')
      if (m.length >= 2) effortKey = normalizeEffortKey(m[m.length - 1])
      if (!effortKey && trigger) {
        const raw = (trigger.textContent || '').replace(modelName, '').trim()
        effortKey = normalizeEffortKey(raw)
      }
      return { trigger, providerId, modelId, modelName, effortKey }
    }

    function waitFor(finder, timeoutMs = 450) {
      return new Promise((resolve) => {
        const first = finder()
        if (first) return resolve(first)
        const start = Date.now()
        const timer = setInterval(() => {
          const hit = finder()
          if (hit || Date.now() - start >= timeoutMs) {
            clearInterval(timer)
            resolve(hit || null)
          }
        }, 20)
      })
    }

    /**
     * 挂载三来源分组模型下拉面板与原版 22 粒子物理加速星场滑块。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     * @param {object} telemetryCtrl 遥测控制器。
     * @param {{fetchImpl?: Function, onOpenDock?: Function}} [options]
     */
    function mountModelPicker(doc, prefsCtrl, telemetryCtrl, options = {}) {
      const fetchImpl = options.fetchImpl ?? (typeof fetch === 'function' ? fetch : null)
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)

      let metaModels = []
      let hostModels = []
      let hostEfforts = []
      let activeEffortKey = ''
      let isOpen = false
      let isSyncing = false
      let isProxying = false
      let sliderRafId = 0
      let disposed = false

      const popover = doc.createElement('section')
      popover.id = 'op-model-popover'
      popover.setAttribute('data-open', '0')
      popover.setAttribute('aria-hidden', 'true')
      popover.setAttribute('role', 'dialog')
      popover.setAttribute('aria-label', '黑曜棱镜模型与推理等级')
      doc.body.appendChild(popover)

      function stopSliderAnim() {
        if (sliderRafId && typeof win?.cancelAnimationFrame === 'function') {
          win.cancelAnimationFrame(sliderRafId)
        }
        sliderRafId = 0
      }

      function el(tag, cls, text) {
        const node = doc.createElement(tag)
        if (cls) node.className = cls
        if (text !== undefined) node.textContent = text
        return node
      }

      function positionPopover(trigger) {
        const rect = trigger?.getBoundingClientRect?.()
        const vw = win?.innerWidth || 1280
        const vh = win?.innerHeight || 800
        const popW = 368
        if (!rect || rect.width === 0) {
          popover.style.left = `${Math.max(12, Math.round((vw - popW) / 2))}px`
          popover.style.bottom = '86px'
          popover.style.top = 'auto'
          return
        }
        const left = Math.max(12, Math.min(vw - popW - 12, Math.round(rect.right - popW)))
        const bottom = Math.max(16, Math.round(vh - rect.top + 10))
        popover.style.left = `${left}px`
        popover.style.bottom = `${bottom}px`
        popover.style.top = 'auto'
      }

      async function loadMetaFromHostApi() {
        if (!fetchImpl) return
        try {
          const res = await fetchImpl(MODELS_META_URL, { cache: 'no-store' })
          if (!res?.ok) return
          const json = await res.json()
          if (json?.ok && Array.isArray(json.providers)) {
            const flat = []
            for (const group of json.providers) {
              for (const m of group.models || []) {
                flat.push({
                  providerId: group.id,
                  modelId: m.id,
                  name: m.name || m.id,
                  contextWindow: m.contextWindow,
                  input: m.input || ['text'],
                  reasoningEfforts: Array.isArray(m.reasoningEfforts) ? m.reasoningEfforts : [],
                })
              }
            }
            metaModels = flat
            if (isOpen) render()
          }
        } catch { /* 静默 */ }
      }

      async function withSilentHostMenu(task) {
        const trigger = findHostModelTrigger(doc)
        if (!trigger || isProxying) return false
        isProxying = true
        doc.body.setAttribute('data-op-proxy-menu', '1')
        try {
          if (trigger.getAttribute?.('aria-expanded') === 'true') {
            trigger.click()
            await new Promise((r) => setTimeout(r, 30))
          }
          trigger.click()
          const menuId = trigger.getAttribute?.('aria-controls')
          const menu = await waitFor(() => (
            (menuId ? doc.getElementById?.(menuId) : null)
            || doc.querySelector?.('[id$="-menu"]')
          ), 400)
          if (!menu) return false
          await task({ menu, trigger })
          return true
        } finally {
          if (trigger.getAttribute?.('aria-expanded') === 'true') trigger.click()
          setTimeout(() => {
            doc.body.removeAttribute('data-op-proxy-menu')
            isProxying = false
          }, 30)
        }
      }

      async function syncFromHostMenu() {
        if (isSyncing) return
        isSyncing = true
        if (isOpen) render()
        try {
          await withSilentHostMenu(async ({ menu, trigger }) => {
            const rootItems = [...(menu.querySelectorAll?.('[role="menuitem"]') || [])]
            if (rootItems[0]) {
              rootItems[0].click()
              await waitFor(() => menu.querySelector?.('[role="menuitemradio"] [data-provider-id]'), 350)
              const radios = [...(menu.querySelectorAll?.('[role="menuitemradio"]') || [])]
              const found = []
              for (const r of radios) {
                const span = r.querySelector?.('[data-provider-id][data-model-id]')
                if (!span) continue
                found.push({
                  providerId: span.getAttribute('data-provider-id') || '',
                  modelId: span.getAttribute('data-model-id') || '',
                  name: (span.textContent || '').trim(),
                  selected: r.getAttribute('aria-checked') === 'true',
                })
              }
              if (found.length > 0) hostModels = found
            }
            trigger.click()
            await new Promise((r) => setTimeout(r, 25))
            trigger.click()
            const menuId = trigger.getAttribute?.('aria-controls')
            const menu2 = await waitFor(() => (
              (menuId ? doc.getElementById?.(menuId) : null) || doc.querySelector?.('[id$="-menu"]')
            ), 350)
            const root2 = [...(menu2?.querySelectorAll?.('[role="menuitem"]') || [])]
            if (root2.length >= 2) {
              root2[1].click()
              await waitFor(() => menu2.querySelector?.('[role="menuitemradio"]'), 350)
              const effRadios = [...(menu2.querySelectorAll?.('[role="menuitemradio"]') || [])]
              const effs = []
              for (const er of effRadios) {
                const label = (er.textContent || '').trim()
                const key = normalizeEffortKey(label)
                if (key) {
                  effs.push({ key, label })
                  if (er.getAttribute('aria-checked') === 'true') activeEffortKey = key
                }
              }
              if (effs.length > 0) hostEfforts = effs
            }
          })
        } catch { /* 静默回退 */ }
        finally {
          isSyncing = false
          if (isOpen) render()
        }
      }

      async function selectHostModel(providerId, modelId) {
        const ok = await withSilentHostMenu(async ({ menu }) => {
          const rootItems = [...(menu.querySelectorAll?.('[role="menuitem"]') || [])]
          if (rootItems[0] && !menu.querySelector?.('[role="menuitemradio"]')) {
            rootItems[0].click()
            await waitFor(() => menu.querySelector?.('[role="menuitemradio"] [data-provider-id]'), 400)
          }
          const radios = [...(menu.querySelectorAll?.('[role="menuitemradio"]') || [])]
          const target = radios.find((r) => {
            const sp = r.querySelector?.('[data-provider-id][data-model-id]')
            return sp && sp.getAttribute('data-provider-id') === providerId && sp.getAttribute('data-model-id') === modelId
          })
          if (target) target.click()
        })
        if (ok) {
          setTimeout(() => {
            hostEfforts = []
            activeEffortKey = ''
            if (isOpen) syncFromHostMenu()
          }, 120)
        }
      }

      async function selectHostEffort(effortKey, effortLabel) {
        activeEffortKey = effortKey
        await withSilentHostMenu(async ({ menu }) => {
          const rootItems = [...(menu.querySelectorAll?.('[role="menuitem"]') || [])]
          if (rootItems.length >= 2) {
            rootItems[1].click()
            await waitFor(() => menu.querySelector?.('[role="menuitemradio"]'), 400)
          }
          const radios = [...(menu.querySelectorAll?.('[role="menuitemradio"]') || [])]
          const target = radios.find((r) => {
            const txt = (r.textContent || '').trim()
            return normalizeEffortKey(txt) === effortKey || (effortLabel && txt.toLowerCase() === effortLabel.toLowerCase())
          })
          if (target) target.click()
        })
      }

      function buildUnifiedModels(current) {
        const metaMap = new Map(metaModels.map((m) => [`${m.providerId}::${m.modelId}`, m]))
        const list = []
        const seen = new Set()

        for (const hm of hostModels) {
          const k = `${hm.providerId}::${hm.modelId}`
          if (seen.has(k)) continue
          seen.add(k)
          const meta = metaMap.get(k)
          list.push({
            providerId: hm.providerId,
            modelId: hm.modelId,
            name: hm.name || meta?.name || hm.modelId,
            contextWindow: meta?.contextWindow ?? null,
            reasoningEfforts: meta?.reasoningEfforts || [],
          })
        }
        for (const mm of metaModels) {
          const k = `${mm.providerId}::${mm.modelId}`
          if (seen.has(k)) continue
          seen.add(k)
          list.push(mm)
        }
        if (list.length === 0 && current.modelId) {
          list.push({
            providerId: current.providerId || 'deepseek-official',
            modelId: current.modelId,
            name: current.modelName || current.modelId,
            contextWindow: null,
            reasoningEfforts: ['off', 'low', 'high', 'max'],
          })
        }
        return list
      }

      function buildEffortChoices(models, current) {
        if (hostEfforts.length > 0) return hostEfforts
        const curMeta = models.find((m) => m.modelId === current.modelId && (!current.providerId || m.providerId === current.providerId))
        const keys = curMeta?.reasoningEfforts?.length ? curMeta.reasoningEfforts : ['off', 'low', 'medium', 'high', 'max']
        return keys.map((k) => ({ key: k, label: EFFORT_EN_LABELS[k] || k }))
      }

      function render() {
        if (disposed || !isOpen) return
        stopSliderAnim()

        const current = readCurrentHostSelection(doc)
        const telSnap = telemetryCtrl?.getSnapshot?.() || null
        const models = buildUnifiedModels(current)
        const groups = groupModelsBySource(models, telSnap)
        const efforts = buildEffortChoices(models, current)
        const curEffort = activeEffortKey || current.effortKey || efforts[0]?.key || 'off'
        const hasOffFirst = efforts.length > 1 && efforts[0]?.key === 'off'
        const energyStart = hasOffFirst ? 1 / (efforts.length - 1) : 0
        const idxNow = Math.max(0, efforts.findIndex((e) => e.key === curEffort))
        const initStar = computeStarfieldParams(efforts.length > 1 ? idxNow / (efforts.length - 1) : 0, energyStart)

        popover.replaceChildren()

        // 1. 顶部栏
        const head = el('div', 'op-mp-head')
        head.appendChild(el('span', 'op-mp-title', '模型'))
        const refreshBtn = el('button', 'op-mp-refresh')
        refreshBtn.type = 'button'
        refreshBtn.setAttribute('title', '同步宿主模型与余额')
        if (isSyncing) refreshBtn.setAttribute('data-spin', '1')
        refreshBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M13.5 8a5.5 5.5 0 1 1-1.4-3.7"/><path d="M13.5 2.5v2.8h-2.8"/></svg>'
        refreshBtn.addEventListener('click', (ev) => {
          ev.stopPropagation()
          telemetryCtrl?.refresh?.(true)
          syncFromHostMenu()
        })
        head.appendChild(refreshBtn)
        popover.appendChild(head)

        // 2. 三来源分组模型列表（分组头纯文字 + 余额，无冗余图标）
        const listEl = el('div', 'op-mp-list')
        for (const group of groups) {
          const grpEl = el('div', 'op-mp-group')
          const gHead = el('div', 'op-mp-group-head')
          gHead.appendChild(el('span', '', group.label))
          if (group.balance) gHead.appendChild(el('span', 'op-mp-group-bal', group.balance))
          grpEl.appendChild(gHead)

          for (const m of group.models) {
            const isActive = m.modelId === current.modelId && (!current.providerId || m.providerId === current.providerId)
            const row = el('button', 'op-mp-row')
            row.type = 'button'
            if (isActive) row.setAttribute('data-active', '1')

            const left = el('span', 'op-mp-row-left')
            const glyph = el('span', 'op-mp-glyph')
            glyph.innerHTML = resolveVendorLogoSvg(`${m.modelId} ${m.name}`, m.providerId)
            left.appendChild(glyph)
            left.appendChild(el('span', 'op-mp-name', m.name))

            if (isActive && curEffort) {
              const badge = el('span', 'op-mp-effort-badge', EFFORT_ZH_SHORT[curEffort] || curEffort)
              badge.style.color = initStar.labelColor
              left.appendChild(badge)
            }
            const ctxStr = formatContextWindow(m.contextWindow)
            if (ctxStr) left.appendChild(el('span', 'op-mp-meta-pill', ctxStr))
            row.appendChild(left)

            const check = el('span', 'op-mp-check')
            if (isActive) {
              check.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4L6.4 11.6L12.8 4.8"/></svg>'
            }
            row.appendChild(check)

            row.addEventListener('click', () => {
              if (!isActive) selectHostModel(m.providerId, m.modelId)
              close()
            })
            grpEl.appendChild(row)
          }
          listEl.appendChild(grpEl)
        }
        popover.appendChild(listEl)

        // 3. 原版 22 粒子物理加速星场「推理等级」滑块
        const effSec = el('div', 'op-mp-effort-sec')
        const effHead = el('div', 'op-mp-effort-head')
        effHead.appendChild(el('span', 'op-mp-effort-title', '推理等级'))
        const valEl = el('span', 'op-mp-effort-val', EFFORT_EN_LABELS[efforts[idxNow]?.key] || efforts[idxNow]?.label || 'Off')
        valEl.style.color = initStar.labelColor
        effHead.appendChild(valEl)
        effSec.appendChild(effHead)

        if (efforts.length >= 2) {
          const slider = el('div', 'op-star-slider')
          slider.setAttribute('role', 'slider')
          slider.setAttribute('aria-label', '推理等级')
          slider.setAttribute('aria-valuemin', '0')
          slider.setAttribute('aria-valuemax', String(efforts.length - 1))
          slider.setAttribute('aria-valuenow', String(idxNow))

          const fill = el('div', 'op-star-fill')
          fill.appendChild(el('div', 'op-star-sweep'))

          // 创建 22 颗独立黄金分割星尘粒子
          const starsWrap = el('div', 'op-star-particles')
          const starEls = []
          for (const meta of STAR_PARTICLES) {
            const sp = el('span', 'op-star-p')
            sp.style.top = `${meta.y}%`
            sp.style.display = 'none'
            const dot = el('span', 'op-star-p-dot')
            dot.style.setProperty('--op-b', String(meta.brightness))
            sp.appendChild(dot)
            starsWrap.appendChild(sp)
            starEls.push({ el: sp, meta })
          }

          const dotsWrap = el('div', 'op-star-dots')
          const dotEls = []
          const thumb = el('div', 'op-star-thumb')

          const fillExpr = (ratio) => `calc(14px + (100% - 28px) * ${clamp01(ratio).toFixed(4)})`

          for (let i = 0; i < efforts.length; i += 1) {
            const dot = el('span', 'op-star-dot')
            dot.style.left = fillExpr(i / (efforts.length - 1))
            dotsWrap.appendChild(dot)
            dotEls.push(dot)
          }

          slider.appendChild(fill)
          slider.appendChild(starsWrap)
          slider.appendChild(dotsWrap)
          slider.appendChild(thumb)

          const maxIdx = efforts.length - 1
          const phys = { x: idxNow / maxIdx, v: 0, target: idxNow / maxIdx }
          let currentIndex = idxNow
          let lastLevelKey = efforts[idxNow]?.key || 'off'
          let lastEnergyBucket = -1
          let lastTs = 0
          let burstTimer = null

          const paintFrame = (pos, snapIdx, triggerRise = false) => {
            const p = clamp01(pos)
            const fExpr = fillExpr(p)
            const sf = computeStarfieldParams(p, energyStart)
            const item = efforts[snapIdx] || efforts[0]
            const levelKey = item?.key || 'off'

            slider.style.setProperty('--op-fill', fExpr)
            slider.style.setProperty('--op-fill-bg', sf.fillBg)
            slider.style.setProperty('--op-energy', sf.energy.toFixed(3))
            slider.style.setProperty('--op-sweep-dur', `${sf.sweepDurationSec.toFixed(2)}s`)
            slider.style.setProperty('--op-stars-opacity', String(sf.starsOpacity))
            slider.setAttribute('aria-valuenow', String(snapIdx))

            // 更新 22 颗星尘显示数与飞行速度（思考等级越高，粒子越多、飞行越快）
            const eBucket = Math.round(sf.energy * 100)
            if (eBucket !== lastEnergyBucket) {
              lastEnergyBucket = eBucket
              for (let i = 0; i < starEls.length; i += 1) {
                const { el: sp, meta } = starEls[i]
                if (i < sf.visibleStars) {
                  const dur = sf.baseDurationSec * meta.jitter
                  const delay = -(((meta.phase + meta.phaseOffset) % 1) * dur)
                  sp.style.display = ''
                  sp.style.animationDuration = `${dur.toFixed(3)}s`
                  sp.style.animationDelay = `${delay.toFixed(3)}s`
                } else {
                  sp.style.display = 'none'
                }
              }
            }

            for (let i = 0; i < dotEls.length; i += 1) {
              const tickPos = i / maxIdx
              dotEls[i].setAttribute('data-reached', p + 0.001 >= tickPos ? '1' : '0')
            }

            valEl.style.color = sf.labelColor
            if (levelKey !== lastLevelKey) {
              lastLevelKey = levelKey
              valEl.textContent = EFFORT_EN_LABELS[levelKey] || item?.label || ''
              if (triggerRise) {
                valEl.removeAttribute('data-rise')
                void valEl.offsetWidth
                valEl.setAttribute('data-rise', '1')
              }
              const activeBadge = popover.querySelector?.('.op-mp-row[data-active="1"] .op-mp-effort-badge')
              if (activeBadge) {
                activeBadge.textContent = EFFORT_ZH_SHORT[levelKey] || levelKey
                activeBadge.style.color = sf.labelColor
              }
            }
          }

          const fireBurst = () => {
            if (burstTimer) clearTimeout(burstTimer)
            slider.removeAttribute('data-burst')
            void slider.offsetWidth
            slider.setAttribute('data-burst', '1')
            burstTimer = setTimeout(() => slider.removeAttribute('data-burst'), 360)
          }

          /** 移植自原版 Lm 的匀变速物理追赶循环（每帧同步更新位置、连续色带与星尘加速）。 */
          const stepPhysics = (ts) => {
            sliderRafId = 0
            if (disposed || !isOpen) return
            const dt = lastTs > 0 ? Math.min(0.05, Math.max(0.002, (ts - lastTs) / 1000)) : 1 / 60
            lastTs = ts

            const diff = phys.target - phys.x
            const dist = Math.abs(diff)
            const maxSpeed = 16
            const accel = 220
            const decel = 150

            if (dist <= 0.002 && Math.abs(phys.v) <= 0.04) {
              phys.x = phys.target
              phys.v = 0
              paintFrame(phys.x, currentIndex, true)
              return
            }

            const dir = diff >= 0 ? 1 : -1
            const braking = phys.v * dir >= 0 && (phys.v * phys.v) / (2 * decel) >= dist
            const a = braking ? -dir * decel : dir * accel
            const nv = Math.max(-maxSpeed, Math.min(maxSpeed, phys.v + a * dt))
            const nx = phys.x + nv * dt

            if ((phys.target - phys.x) * (phys.target - nx) <= 0) {
              phys.x = phys.target
              phys.v = 0
              paintFrame(phys.x, currentIndex, true)
              return
            }
            phys.x = clamp01(nx)
            phys.v = nv
            paintFrame(phys.x, Math.round(phys.x * maxIdx), true)

            if (typeof win?.requestAnimationFrame === 'function') {
              sliderRafId = win.requestAnimationFrame(stepPhysics)
            }
          }

          const animateToTarget = (targetIdx) => {
            currentIndex = targetIdx
            phys.target = targetIdx / maxIdx
            lastTs = 0
            stopSliderAnim()
            if (typeof win?.requestAnimationFrame === 'function') {
              sliderRafId = win.requestAnimationFrame(stepPhysics)
            } else {
              phys.x = phys.target
              paintFrame(phys.x, currentIndex, true)
            }
          }

          paintFrame(phys.x, idxNow, false)

          const ratioFromClientX = (clientX) => {
            const r = slider.getBoundingClientRect?.()
            if (!r || r.width <= 0) return phys.x
            return clamp01((clientX - r.left - 14) / Math.max(1, r.width - 28))
          }

          let movedDuringDrag = false
          let downX = 0

          slider.addEventListener('pointerdown', (ev) => {
            ev.preventDefault?.()
            stopSliderAnim()
            downX = ev.clientX
            movedDuringDrag = false
            slider.setAttribute('data-dragging', '1')
            slider.setPointerCapture?.(ev.pointerId)
            const ratio = ratioFromClientX(ev.clientX)
            const nearest = Math.round(ratio * maxIdx)
            // 如果直接远距离点轨道，稍后松手走丝滑匀变速追赶；若按下就开始拖，则实时跟手
            currentIndex = nearest
            if (Math.abs(ratio - phys.x) < 0.14) {
              phys.x = phys.target = ratio
              phys.v = 0
              paintFrame(ratio, nearest, true)
            }
          })

          slider.addEventListener('pointermove', (ev) => {
            if (slider.getAttribute('data-dragging') !== '1') return
            if (Math.abs(ev.clientX - downX) > 3) movedDuringDrag = true
            const ratio = ratioFromClientX(ev.clientX)
            const nearest = Math.round(ratio * maxIdx)
            currentIndex = nearest
            phys.x = phys.target = ratio
            phys.v = 0
            paintFrame(ratio, nearest, true)
          })

          const commitDrag = (ev) => {
            if (slider.getAttribute('data-dragging') !== '1') return
            slider.removeAttribute('data-dragging')
            slider.releasePointerCapture?.(ev.pointerId)
            if (!movedDuringDrag && Number.isFinite(ev.clientX)) {
              const ratio = ratioFromClientX(ev.clientX)
              currentIndex = Math.round(ratio * maxIdx)
            }
            animateToTarget(currentIndex)
            fireBurst()
            const chosen = efforts[currentIndex]
            if (chosen) selectHostEffort(chosen.key, chosen.label)
          }

          slider.addEventListener('pointerup', commitDrag)
          slider.addEventListener('pointercancel', commitDrag)

          effSec.appendChild(slider)
        } else {
          effSec.appendChild(el('div', 'op-mp-effort-empty', '当前模型为自适应推理，无需切换档位'))
        }
        popover.appendChild(effSec)

        // 4. 查看用量与余额
        const usageRow = el('button', 'op-mp-action-row')
        usageRow.type = 'button'
        const usageLeft = el('span', 'op-mp-action-left')
        usageLeft.innerHTML = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2.5 11.5a5.5 5.5 0 1 1 11 0"/><path d="M8 8.5l2.6-2.6"/><circle cx="8" cy="11.5" r="1"/></svg><span>查看用量与余额</span>'
        usageRow.appendChild(usageLeft)
        usageRow.appendChild(el('span', '', '›'))
        usageRow.addEventListener('click', () => {
          close()
          telemetryCtrl?.open?.()
        })
        popover.appendChild(usageRow)

        // 5. 底部总览条
        const foot = el('div', 'op-mp-footer')
        const footInfo = el('div', 'op-mp-foot-info')
        const totalStr = telSnap?.summary?.totalCny ? `¥${telSnap.summary.totalCny}` : '¥—'
        const todayTok = telSnap?.usage?.today?.total || 0
        const tokLabel = todayTok >= 1_000_000
          ? `${(todayTok / 1_000_000).toFixed(2)}M`
          : todayTok >= 1_000 ? `${(todayTok / 1_000).toFixed(1)}K` : String(todayTok)
        footInfo.appendChild(el('div', 'op-mp-foot-title', `可用余额 ${totalStr}`))
        footInfo.appendChild(el('div', 'op-mp-foot-sub', `今日消耗 ${tokLabel} Token`))
        foot.appendChild(footInfo)

        const dockBtn = el('button', 'op-mp-foot-btn', '控制中心')
        dockBtn.type = 'button'
        dockBtn.addEventListener('click', () => {
          close()
          options.onOpenDock?.()
        })
        foot.appendChild(dockBtn)
        popover.appendChild(foot)
      }

      function setOpen(next) {
        isOpen = !!next
        popover.setAttribute('data-open', isOpen ? '1' : '0')
        popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
        if (!isOpen) stopSliderAnim()
      }

      function open(anchorTrigger) {
        if (disposed || prefsCtrl.get().prismModelPicker === false) return
        const trigger = anchorTrigger || findHostModelTrigger(doc)
        positionPopover(trigger)
        setOpen(true)
        render()
        loadMetaFromHostApi()
        if (hostModels.length === 0 || hostEfforts.length === 0) {
          syncFromHostMenu()
        }
      }

      function close() {
        if (isOpen) setOpen(false)
      }

      function toggle(anchorTrigger) {
        if (!isOpen) open(anchorTrigger)
        else close()
      }

      const onDocClickCapture = (ev) => {
        if (disposed || isProxying || prefsCtrl.get().prismModelPicker === false) return
        const target = ev.target
        if (!target || typeof target.closest !== 'function') return
        const btn = target.closest('[data-composer-card] button[aria-haspopup="menu"]')
        if (!btn) return
        const isModelBtn = Boolean(btn.querySelector?.('[data-provider-id][data-model-id]'))
        if (!isModelBtn) return
        ev.preventDefault?.()
        ev.stopImmediatePropagation?.()
        toggle(btn)
      }

      const onDocPointerDown = (ev) => {
        if (!isOpen) return
        const trigger = findHostModelTrigger(doc)
        if (!popover.contains(ev.target) && !(trigger && trigger.contains?.(ev.target))) {
          close()
        }
      }

      const onKeyDown = (ev) => {
        if (ev.altKey && !ev.ctrlKey && !ev.metaKey && String(ev.key).toLowerCase() === 'm') {
          ev.preventDefault?.()
          toggle()
        } else if (ev.key === 'Escape' && isOpen) {
          close()
        }
      }

      doc.addEventListener?.('click', onDocClickCapture, true)
      doc.addEventListener?.('pointerdown', onDocPointerDown, true)
      doc.addEventListener?.('keydown', onKeyDown)

      const unsubTel = telemetryCtrl?.subscribe?.(() => {
        if (isOpen) render()
      })

      loadMetaFromHostApi()

      function dispose() {
        if (disposed) return
        disposed = true
        stopSliderAnim()
        unsubTel?.()
        doc.removeEventListener?.('click', onDocClickCapture, true)
        doc.removeEventListener?.('pointerdown', onDocPointerDown, true)
        doc.removeEventListener?.('keydown', onKeyDown)
        doc.body.removeAttribute('data-op-proxy-menu')
        popover.remove()
      }

      return { open, close, toggle, dispose }
    }

    /* === prism-rim.js === */
    /**
     * Prism Rim 鼠标追光棱镜描边控制器（原版 CSS 环状遮罩方案）。
     * 通过与目标容器完全一致的 border-radius / corner-shape + 1px content-box exclude mask
     * 精准覆盖在目标容器的真实边框正上方，彻底消除 Canvas 取整与 Windows DPI 缩放导致的双线/圆角错位。
     * 窗口失焦、页面隐藏、性能模式或指针静止后立即 0fps 休眠。
     */

    const RIM_PALETTES = {
      follow: ['#ffffff', '#60a5fa', '#a78bfa', '#38bdf8'],
      cobalt: ['#f0f9ff', '#7ce2ff', '#4285f4', '#1b49b2'],
      iris: ['#f5f3ff', '#ddd6fe', '#a58af8', '#6d28d9'],
      amber: ['#fffbeb', '#fde68a', '#f2b84b', '#d97706'],
      mono: ['#f8fafc', '#e2e8f0', '#94a3b8', '#475569'],
      warm: ['#fff6ee', '#f6bd60', '#f0a37e', '#d97757'],
    }

    const RIM_TARGET_SELECTOR = '[data-composer-card], [data-queue-dock] > div, [data-testid="todo-panel"], [data-approval-key], [data-question-key], #op-home-studio-panel, [data-trigger-menu]'

    /** 根据当前偏好解析描边光谱色板。 */
    function resolveRimPalette(prefs) {
      const accent = prefs?.accentTone || 'follow'
      if (accent !== 'follow' && RIM_PALETTES[accent]) return RIM_PALETTES[accent]
      if (prefs?.palette === 'warm' || prefs?.palette === 'alabaster') return RIM_PALETTES.warm
      return RIM_PALETTES.follow
    }

    /** 计算单个目标容器上描边环的精确内缩与圆角，避免任何 overflow:hidden 裁切或双线错位。 */
    function syncRingGeometry(win, host, ring) {
      const cs = win?.getComputedStyle?.(host)
      if (!cs) return
      const bwT = Number.parseFloat(cs.borderTopWidth) || 0
      const bwR = Number.parseFloat(cs.borderRightWidth) || 0
      const bwB = Number.parseFloat(cs.borderBottomWidth) || 0
      const bwL = Number.parseFloat(cs.borderLeftWidth) || 0
      const ov = `${cs.overflowX || cs.overflow || 'visible'} ${cs.overflowY || cs.overflow || 'visible'}`
      const isClipped = /\b(?:hidden|clip|auto|scroll)\b/.test(ov)

      if (!isClipped && (bwT > 0 || bwR > 0 || bwB > 0 || bwL > 0)) {
        // 精准覆盖在目标容器真实 border 之上（0.00px 误差重合，自动继承四角圆角与 corner-shape）
        ring.style.top = `${-bwT}px`
        ring.style.right = `${-bwR}px`
        ring.style.bottom = `${-bwB}px`
        ring.style.left = `${-bwL}px`
        ring.style.borderRadius = 'inherit'
        ring.style.padding = `${Math.max(1, bwT)}px ${Math.max(1, bwR)}px ${Math.max(1, bwB)}px ${Math.max(1, bwL)}px`
      } else {
        // 兜底：若第三方容器强制裁剪了边框外区域，则紧贴内缘并同步扣除边框厚度校正四角圆角
        ring.style.top = '0px'
        ring.style.right = '0px'
        ring.style.bottom = '0px'
        ring.style.left = '0px'
        const rTL = Math.max(0, (Number.parseFloat(cs.borderTopLeftRadius) || 0) - Math.max(bwT, bwL))
        const rTR = Math.max(0, (Number.parseFloat(cs.borderTopRightRadius) || 0) - Math.max(bwT, bwR))
        const rBR = Math.max(0, (Number.parseFloat(cs.borderBottomRightRadius) || 0) - Math.max(bwB, bwR))
        const rBL = Math.max(0, (Number.parseFloat(cs.borderBottomLeftRadius) || 0) - Math.max(bwB, bwL))
        ring.style.borderRadius = `${rTL}px ${rTR}px ${rBR}px ${rBL}px`
        ring.style.padding = '1px'
      }
    }

    /**
     * 挂载 Prism Rim 指针追光描边引擎。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     */
    function mountPrismRim(doc, prefsCtrl) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const tracked = new Map() // hostEl -> ringEl
      let ptrX = -9999
      let ptrY = -9999
      let rafId = 0
      let sleeping = false
      let disposed = false

      function isEnabled() {
        const p = prefsCtrl.get()
        if (sleeping || !p.prismRim || p.performanceMode === 'performance') return false
        if (Number(p.ambientIntensity) <= 0) return false
        if (win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false
        return true
      }

      function clearAll() {
        for (const [host, ring] of tracked) {
          if (!host.isConnected) {
            ring.remove()
            tracked.delete(host)
            continue
          }
          ring.style.setProperty('--op-rim-o', '0')
        }
      }

      function syncTargets() {
        const nodes = [...(doc.querySelectorAll?.(RIM_TARGET_SELECTOR) || [])]
        const live = new Set(nodes)
        for (const [host, ring] of tracked) {
          if (!live.has(host)) {
            ring.remove()
            tracked.delete(host)
          }
        }
        for (const host of nodes) {
          if (tracked.has(host)) continue
          const ring = doc.createElement('span')
          ring.className = 'op-prism-rim-ring'
          ring.setAttribute('aria-hidden', 'true')
          host.appendChild(ring)
          syncRingGeometry(win, host, ring)
          tracked.set(host, ring)
        }
      }

      function renderFrame() {
        rafId = 0
        if (disposed || !isEnabled()) {
          clearAll()
          return
        }
        syncTargets()
        const prefs = prefsCtrl.get()
        const colors = resolveRimPalette(prefs)
        const ambient = Math.max(0, Math.min(1, Number(prefs.ambientIntensity ?? 100) / 100))

        for (const [host, ring] of tracked) {
          const rect = host.getBoundingClientRect?.()
          if (!rect || rect.width < 40 || rect.height < 24) continue

          const localX = ptrX - rect.left
          const localY = ptrY - rect.top
          const dx = localX < 0 ? -localX : localX > rect.width ? localX - rect.width : 0
          const dy = localY < 0 ? -localY : localY > rect.height ? localY - rect.height : 0
          const dist = Math.hypot(dx, dy)
          const strength = dist > 230 ? 0 : (1 - dist / 230) * 0.92 * ambient

          if (strength <= 0.01) {
            ring.style.setProperty('--op-rim-o', '0')
            continue
          }

          const reach = Math.round(Math.max(140, Math.min(270, Math.max(rect.width, rect.height) * 0.44)))
          ring.style.setProperty('--op-rim-x', `${localX.toFixed(1)}px`)
          ring.style.setProperty('--op-rim-y', `${localY.toFixed(1)}px`)
          ring.style.setProperty('--op-rim-r', `${reach}px`)
          ring.style.setProperty('--op-rim-c0', colors[0])
          ring.style.setProperty('--op-rim-c1', colors[1])
          ring.style.setProperty('--op-rim-c2', colors[2])
          ring.style.setProperty('--op-rim-c3', colors[3])
          ring.style.setProperty('--op-rim-o', strength.toFixed(3))
        }
      }

      function schedule() {
        if (disposed || rafId || !isEnabled()) return
        if (typeof win?.requestAnimationFrame === 'function') {
          rafId = win.requestAnimationFrame(renderFrame)
        } else {
          renderFrame()
        }
      }

      const onMove = (ev) => {
        ptrX = ev.clientX
        ptrY = ev.clientY
        schedule()
      }
      const onLeave = () => {
        ptrX = -9999
        ptrY = -9999
        clearAll()
      }
      const onSleep = () => {
        sleeping = true
        if (rafId && win?.cancelAnimationFrame) win.cancelAnimationFrame(rafId)
        rafId = 0
        clearAll()
      }
      const onWake = () => {
        sleeping = !!doc.hidden
      }

      const onResize = () => {
        for (const [host, ring] of tracked) {
          if (host.isConnected) syncRingGeometry(win, host, ring)
        }
      }

      win?.addEventListener?.('pointermove', onMove, { passive: true })
      win?.addEventListener?.('resize', onResize, { passive: true })
      doc.addEventListener?.('pointerleave', onLeave)
      win?.addEventListener?.('blur', onSleep)
      win?.addEventListener?.('focus', onWake)
      doc.addEventListener?.('visibilitychange', () => {
        if (doc.hidden) onSleep()
        else onWake()
      })

      const unsubPrefs = prefsCtrl.subscribe(() => {
        if (!isEnabled()) clearAll()
        else schedule()
      })

      function dispose() {
        if (disposed) return
        disposed = true
        if (rafId && win?.cancelAnimationFrame) win.cancelAnimationFrame(rafId)
        unsubPrefs()
        win?.removeEventListener?.('pointermove', onMove)
        win?.removeEventListener?.('resize', onResize)
        doc.removeEventListener?.('pointerleave', onLeave)
        win?.removeEventListener?.('blur', onSleep)
        win?.removeEventListener?.('focus', onWake)
        for (const ring of tracked.values()) ring.remove()
        tracked.clear()
      }

      return { dispose, refresh: schedule }
    }

    /* === conv-aura.js === */
    /**
     * Conv Aura 对话状态语义极光、首页深海点阵呼吸与跃海鲸鱼巡航控制器。
     * - 根据 dsh 宿主真实 DOM 状态（hero / running / awaiting / error / idle）平滑切换暗色极光；
     * - 在新对话首页自动高频唤醒官方原生 PixelWhale（点阵/代码字符跃海鲸鱼交替登场）；
     * - 失焦、后台、性能省电或无障碍减少动效下严格 0fps 休眠。
     */

    const HERO_WHALE_INITIAL_DELAY_MS = 450
    const HERO_WHALE_INTERVAL_MS = 7200

    /** 从宿主 DOM 检测当前会话语义状态（正式对话严格优先，避免隐藏 hero 节点误触发首页背景）。 */
    function detectHostPhase(doc) {
      if (doc.querySelector?.('[data-approval-key], [data-question-key]')) return 'awaiting'
      if (doc.querySelector?.('[data-streaming], [data-variant="think"][data-state="running"]')) return 'running'
      if (doc.querySelector?.('[data-chat-flow-kind="turn-error"]')) return 'error'
      if (doc.querySelector?.('[data-phase="active"], [data-chat-flow-kind="user"], [data-chat-flow-kind="assistant-step"]')) {
        return 'idle'
      }
      if (doc.querySelector?.('[data-phase="hero"]')) return 'hero'
      return 'idle'
    }

    /**
     * 触发一次宿主新对话首页原生 PixelWhale 跃海动画。
     * 向位于 PixelWhale.layer 内部的空白滚动容器派发主按钮冒泡 click，零侵入且不抢夺输入框焦点。
     */
    function triggerHeroWhale(doc) {
      const win = doc?.defaultView || (typeof window !== 'undefined' ? window : null)
      const whaleCanvas = doc?.querySelector?.('[data-phase="hero"] canvas[data-home-whale]')
      if (!whaleCanvas) return false

      // 若用户正在拖选文字则不干扰
      try {
        const sel = win?.getSelection?.()
        if (sel && !sel.isCollapsed) return false
      } catch { /* 忽略 */ }

      const target = doc.querySelector?.('[data-phase="hero"] [data-conversation-scroll]') || whaleCanvas.parentElement
      if (!target || typeof target.dispatchEvent !== 'function') return false

      const MouseEventCtor = win?.MouseEvent ?? (typeof MouseEvent !== 'undefined' ? MouseEvent : null)
      const ev = MouseEventCtor
        ? new MouseEventCtor('click', { bubbles: true, cancelable: true, button: 0 })
        : { type: 'click', bubbles: true, button: 0 }
      try {
        target.dispatchEvent(ev)
        return true
      } catch {
        return false
      }
    }

    /**
     * 挂载对话语义极光与首页跃海鲸鱼控制器。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     */
    function mountConvAura(doc, prefsCtrl) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const listeners = new Set()
      let phase = 'idle'
      let sleeping = false
      let timer = null
      let whaleInitTimer = null
      let whaleLoopTimer = null
      let disposed = false

      const layer = doc.createElement('div')
      layer.id = 'op-conv-aura-layer'
      layer.setAttribute('aria-hidden', 'true')

      const wide = doc.createElement('div')
      wide.className = 'op-aura-wide'
      const core = doc.createElement('div')
      core.className = 'op-aura-core'
      layer.appendChild(wide)
      layer.appendChild(core)
      doc.body.appendChild(layer)

      function ensureLayerHost() {
        const activeStage = doc.querySelector?.('[data-phase="active"]')
        const target = activeStage || doc.body
        if (!target) return
        if (layer.parentNode !== target) {
          if (target.firstChild && typeof target.insertBefore === 'function') {
            target.insertBefore(layer, target.firstChild)
          } else if (typeof target.appendChild === 'function') {
            target.appendChild(layer)
          }
        }
        layer.setAttribute('data-docked', activeStage ? 'stage' : 'body')
      }

      function stopWhaleCruise() {
        if (whaleInitTimer && typeof clearTimeout === 'function') clearTimeout(whaleInitTimer)
        if (whaleLoopTimer && win?.clearInterval) win.clearInterval(whaleLoopTimer)
        whaleInitTimer = null
        whaleLoopTimer = null
      }

      function canRunHeroEffects() {
        if (disposed || sleeping || doc.hidden) return false
        const p = prefsCtrl.get()
        if (p.homeRipple === false) return false
        if (p.performanceMode === 'performance') return false
        if (Number(p.ambientIntensity) <= 0) return false
        if (win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false
        return phase === 'hero'
      }

      function syncWhaleCruise() {
        if (!canRunHeroEffects()) {
          stopWhaleCruise()
          return
        }
        if (whaleLoopTimer || whaleInitTimer) return

        if (typeof setTimeout === 'function') {
          whaleInitTimer = setTimeout(() => {
            whaleInitTimer = null
            if (!canRunHeroEffects()) return
            triggerHeroWhale(doc)
            if (win?.setInterval && !whaleLoopTimer) {
              whaleLoopTimer = win.setInterval(() => {
                if (!canRunHeroEffects()) {
                  stopWhaleCruise()
                  return
                }
                triggerHeroWhale(doc)
              }, HERO_WHALE_INTERVAL_MS)
            }
          }, HERO_WHALE_INITIAL_DELAY_MS)
        }
      }

      function sync() {
        if (disposed) return
        const p = prefsCtrl.get()
        const nextPhase = detectHostPhase(doc)
        const phaseChanged = nextPhase !== phase
        phase = nextPhase

        ensureLayerHost()

        const allow = p.convAura !== false
          && p.darkAura !== 'off'
          && p.performanceMode !== 'performance'
          && Number(p.ambientIntensity) > 0
          && phase !== 'hero'

        layer.setAttribute('data-active', allow ? '1' : '0')
        layer.setAttribute('data-phase', phase)
        layer.setAttribute('data-ripple', p.homeRipple ? '1' : '0')
        doc.body.setAttribute('data-op-conv-aura', allow ? '1' : '0')
        doc.body.setAttribute('data-op-conv-phase', phase)

        const isSleep = sleeping || doc.hidden
        layer.setAttribute('data-aura-sleep', isSleep ? '1' : '0')
        if (isSleep) doc.body.setAttribute('data-op-win-blur', '1')
        else doc.body.removeAttribute('data-op-win-blur')

        // 仅在真正的新对话首页（phase === 'hero'）启用首页微光背景与跃海鲸鱼；
        // 进入正式对话后由 [data-phase="active"] 底部柔光极光接管，保持正文阅读区纯净
        const heroFxOn = phase === 'hero' && p.homeRipple !== false && Number(p.ambientIntensity) > 0
        doc.body.setAttribute('data-op-hero-fx', heroFxOn ? '1' : '0')

        syncWhaleCruise()

        if (phaseChanged) {
          for (const fn of listeners) {
            try { fn(phase) } catch { /* 隔离监听者异常 */ }
          }
        }
      }

      const onBlur = () => {
        sleeping = true
        sync()
      }
      const onFocus = () => {
        sleeping = false
        sync()
      }
      const onVis = () => {
        sleeping = !!doc.hidden
        sync()
      }

      win?.addEventListener?.('blur', onBlur)
      win?.addEventListener?.('focus', onFocus)
      doc.addEventListener?.('visibilitychange', onVis)
      const unsubPrefs = prefsCtrl.subscribe(() => sync())

      sync()
      if (win?.setInterval) {
        timer = win.setInterval(() => {
          if (!doc.hidden && !sleeping) sync()
        }, 650)
      }

      function getPhase() {
        return phase
      }

      function subscribe(fn) {
        listeners.add(fn)
        return () => listeners.delete(fn)
      }

      function dispose() {
        if (disposed) return
        disposed = true
        stopWhaleCruise()
        if (timer && win?.clearInterval) win.clearInterval(timer)
        unsubPrefs()
        win?.removeEventListener?.('blur', onBlur)
        win?.removeEventListener?.('focus', onFocus)
        doc.removeEventListener?.('visibilitychange', onVis)
        doc.body.removeAttribute('data-op-win-blur')
        doc.body.removeAttribute('data-op-hero-fx')
        doc.body.removeAttribute('data-op-conv-aura')
        doc.body.removeAttribute('data-op-conv-phase')
        layer.remove()
        listeners.clear()
      }

      return { getPhase, subscribe, sync, dispose }
    }

    /* === smooth-caret.js === */
    /**
     * Smooth Caret 丝滑光标叠加控制器。
     * 仅在聚焦于 [data-composer-input] 且折叠选区时显示微光缓动光标，失焦即刻隐藏。
     */
    function mountSmoothCaret(doc, prefsCtrl) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const caret = doc.createElement('div')
      caret.id = 'op-smooth-caret'
      caret.setAttribute('aria-hidden', 'true')
      doc.body.appendChild(caret)

      let disposed = false

      function hide() {
        caret.setAttribute('data-visible', '0')
      }

      function updatePosition() {
        if (disposed || !prefsCtrl.get().smoothCaret || doc.hidden) {
          hide()
          return
        }
        const active = doc.activeElement
        if (!active || !active.closest?.('[data-composer-input]')) {
          hide()
          return
        }
        const sel = win?.getSelection?.()
        if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) {
          hide()
          return
        }
        try {
          const range = sel.getRangeAt(0).cloneRange()
          const rects = range.getClientRects?.()
          const rect = rects && rects.length > 0 ? rects[rects.length - 1] : range.getBoundingClientRect?.()
          if (!rect || (rect.left === 0 && rect.top === 0)) {
            hide()
            return
          }
          const h = Math.max(14, Math.min(26, rect.height || 18))
          caret.style.height = `${h}px`
          caret.style.transform = `translate3d(${Math.round(rect.left)}px, ${Math.round(rect.top)}px, 0)`
          caret.setAttribute('data-visible', '1')
        } catch {
          hide()
        }
      }

      doc.addEventListener?.('selectionchange', updatePosition)
      doc.addEventListener?.('keyup', updatePosition, true)
      doc.addEventListener?.('input', updatePosition, true)
      doc.addEventListener?.('focusout', hide, true)
      win?.addEventListener?.('blur', hide)
      const unsubPrefs = prefsCtrl.subscribe(() => {
        if (!prefsCtrl.get().smoothCaret) hide()
      })

      function dispose() {
        if (disposed) return
        disposed = true
        unsubPrefs()
        doc.removeEventListener?.('selectionchange', updatePosition)
        doc.removeEventListener?.('keyup', updatePosition, true)
        doc.removeEventListener?.('input', updatePosition, true)
        doc.removeEventListener?.('focusout', hide, true)
        win?.removeEventListener?.('blur', hide)
        caret.remove()
      }

      return { dispose }
    }

    /* === mascot.js === */
    /**
     * 黑曜棱镜原版像素小鲸鱼桌宠（1:1 移植自 Obsidian Prism dual-mascot-rig.js 像素骨架与调色板）。
     *
     * 视觉与行为特征：
     * - PX = 3 零黑描边纯方块像素画，96×84 CSS 画布（DPR 整数像素对齐，零模糊）
     * - 1:1 复刻原版电光蓝鲸身、大白肚皮、浅蓝肚底、双黑竖眼、小胸鳍、经典像素翘尾与三帧蓝色喷泉水柱
     * - 底部 Prism Rim 棱镜反光（随当前插件强调色在鲸腹底沿柔和折射）
     * - 日常微动态：呼吸、单/双眨眼、鲸尾拍浪、胸鳍轻摆、四处张望、定时悠闲巡航与喷水
     * - 宿主状态联动：对话生成中（写代码）、完成庆祝（喷水+爱心）、待审批（冒汗等待）、出错（警灯闪烁）、60s 无操作自动团成面包卷打盹（Zzz+气泡）
     * - 丰富交互：单击压扁喷水、连点欢呼、悬停轻抚、按住拎起沿输入框顶沿任意拖放，且自动爬到排队消息/待办卡片右上沿避让
     * - 窗口失焦 / 性能模式 / 减少动效下自动 0fps 休眠定格
     */
    const WHALE_PX = 3
    const WHALE_CANVAS_W = 96
    const WHALE_CANVAS_H = 84
    const WHALE_OX = 8
    const WHALE_OY = 17
    const TICK_MS = 100
    const SLEEP_AFTER_MS = 60_000

    function decodePal(spec, base) {
      const out = base ? { ...base } : {}
      for (const part of spec.split(';')) {
        if (!part) continue
        out[part[0]] = part[1] === 'r' ? part.slice(1) : '#' + part.slice(1)
      }
      return out
    }

    const SHARED_PROP_PALETTE = decodePal(
      'k9c958c;wfbf8f1;cecdfc6;ga8a194;B5b8fb9;bcfe3ee;rcc4f45;ye8b64a;hrgba(20, 20, 19, 0.20);' +
      'd9a8e80;D6f8ca6;pef9aa6;n8b5e3c;l6a6158;e78716a;A3d8bff;Ed6e8ff;C2753a8;' +
      'irgba(80, 150, 255, 0.78);Irgba(80, 150, 255, 0.32);Lff3b30;Hffd6d2;xb3312a;' +
      'jrgba(255, 80, 60, 0.78);Jrgba(255, 80, 60, 0.32)'
    )

    /** 黑曜棱镜原版小鲸鱼像素调色板。 */
    const WHALE_PALETTE = Object.freeze(decodePal(
      '#4e6fff;s3450cf;o141413;O4e6fff;q86a2ff;Qc7d6ff;Ue5f0ff;Ta8cbff;X38bdf8',
      SHARED_PROP_PALETTE
    ))

    const RIM_RGB_BY_ACCENT = Object.freeze({
      default: ['164,208,255', '155,114,203'],
      cobalt: ['148,228,255', '66,133,244'],
      iris: ['221,214,254', '165,138,248'],
      amber: ['253,230,138', '242,184,75'],
      mono: ['236,242,248', '148,163,184'],
      warm: ['255,220,176', '240,163,126'],
    })

    function mirrorFrame(fr, partW = 16) {
      const w = Math.max(...fr.rows.map((r) => r.length))
      const rows = fr.rows.map((r) => r.padEnd(w, '.').split('').reverse().join(''))
      return fr.grounded
        ? { rows, ox: partW - (fr.ox + w), oy: fr.oy, grounded: true }
        : { rows, ox: partW - (fr.ox + w), oy: fr.oy }
    }

    function recolorFrame(fr, map) {
      return {
        ...fr,
        rows: fr.rows.map((r) => r.replace(/./g, (ch) => map[ch] || ch)),
      }
    }

    const WHALE_ATLAS_RAW =
      'shadow!w12=2,10,g:12h;w14=1,10,g:14h;w10=3,10,g:10h|' +
      'body!stand=2,1:.10#./12#*4/##8U##/#10U#/.#8U#./..8T..;' +
        'squash=1,3:..10s../.12#./14#*2/##10U##/.#10U#./..10T..;' +
        'loaf=2,4:.10s./12#*2/##8U##/#10U#/.10T.;' +
        'stretch=2,0:.s9#./12#*4/##8U##/#10U#/.#8U#./..8T..;' +
        'flat=2,7:.10s./12#/#10U#;' +
        'turnL=2,1:.9#s./11#s*4/#8U##s/10U#s/.8U#s./..8T..;' +
        'turnR=~turnL;' +
        'leanR=2,1:..10#/.12#*4/.##8U##/#10U#./.#8U#../..8T..;' +
        'leanL=1,1:.10#../12#.*4/##8U##./.#10U#/..#8U#./..8T..;' +
        'peek=2,2:.10#./12#*4/##8T##|' +
      'paws!none=0,6:.s/ss;flap=0,5:ss/.s;cheer=0,4:ss12.ss/.s12.s.;up=@cheer,0,2;upR=14,4:ss/.s;' +
        'write1=0,5:.s11.ss/ss11.ss;write2=0,6:.s12.ss/ss12.ss;tuck=1,7:s|' +
      'tail!up=13,1:..#..#/..4#/3.##./..3#./.3#../##s3.;' +
        'sway=13,2:3.#..#/..4#./..3#../.3#3./##s4.;' +
        'curl=13,3:..#.#./..3#./.3#../##s3.;' +
        'loaf=13,5:..#.#./.3#../##s3.;' +
        'puff=13,0:..#..#/..4#/..3#./.3#../3#3./##s3.|' +
      'eyes!open=4,3:o6.o*2;openL=@open,3,3;openR=@open,5,3;half=4,4:o6.o;shut=3,4:oo6.oo;' +
        'happy=3,3:.o6.o./o.o4.o.o;squint=4,3:o6.o/.o4.o./o6.o;wide=3,3:oo6.oo*2;' +
        'blink=3,4:ss6.ss;loafShut=3,5:oo6.oo;loafHalf=4,5:o6.o;flatEyes=4,8:oo4.oo|' +
      'mouth!small=6,5:.ss.;yawn=6,5:4s/.ss.|' +
      'props!whaleSpout0=5,-3:.B..B./..AA../..BA../..AA..;' +
        'whaleSpout1=4,-5:.B4.B./B.A..A.B/..AB.BA./3.AA3./3.BA3./3.AA3.;' +
        'whaleSpout2=3,-5:..B4.B../.A6.A./B3.BB3.B/4.AA4./.B..BA..B./4.AA4.;' +
        'quill1=15,3:..B/.B./k..;quill2=@quill1,16,4;' +
        'sheet=12,8:6c/ckk3c/6g;' +
        'sirenDim=5,-4:..LL../.4x.*2/6l;sirenL=5,-4:..Lx../.HLxx./.LLxx./6l;' +
        'sirenF=5,-4:..HH../.LHHL./.4L./6l;sirenR=~sirenL;' +
        'beamL=-1,-7:J5./.j4./..j3./6./J3j../6./.Jjj..;beamF=4,-7:J..JJ..J/.j.jj.j.|' +
      'syms!heart=5,-7:.r.r./5r/.3r./..r..;spark=5,-8:..y..*2/5y/..y..*2;' +
        'z1=10,-6:4k/..k./.k../4k;z2=12,-9:3k/.k./3k;bang=6,-8:.r.*3/3./.r.;' +
        'note=5,-8:..kk./..k.k/..k../3k../kk3.;sweat=13,-4:.B./BbB*2/.B.;tilde=5,-7:.k3./k.k.k/3.k.;' +
        'dozeZ0=@z2,12,-3;dozeZ1=@z1,13,-7;dozeZ2=14,-12:5k/3.k./..k../.k3./5k;' +
        'sleepBubble0=12,4:.b./bEb/.b.;sleepBubble1=12,3:.bb./bEwb/bEEb/.bb.'

    function decodeAtlas(raw) {
      const out = {}
      for (const sec of raw.split('|')) {
        const bi = sec.indexOf('!')
        const secKey = sec.slice(0, bi)
        const grp = {}
        for (const item of sec.slice(bi + 1).split(';')) {
          const eq = item.indexOf('=')
          const name = item.slice(0, eq)
          const rhs = item.slice(eq + 1)
          const c0 = rhs[0]
          if (c0 === '@' || c0 === '~') {
            const [ref, ox, oy] = rhs.slice(1).split(',')
            const src = c0 === '~' ? mirrorFrame(grp[ref], 16) : grp[ref]
            grp[name] = ox !== undefined ? { ...src, ox: +ox, oy: +oy } : { ...src }
            continue
          }
          const co = rhs.indexOf(':')
          const [ox, oy, fl] = rhs.slice(0, co).split(',')
          const body = rhs.slice(co + 1)
          const rows = []
          if (body) {
            for (const seg of body.split('/')) {
              const st = seg.indexOf('*')
              const rRaw = st >= 0 ? seg.slice(0, st) : seg
              const n = st >= 0 ? +seg.slice(st + 1) : 1
              const row = rRaw.replace(/(\d+)(.)/g, (_, cnt, ch) => ch.repeat(+cnt))
              for (let i = 0; i < n; i += 1) rows.push(row)
            }
          }
          grp[name] = fl === 'g' ? { ox: +ox, oy: +oy, grounded: true, rows } : { ox: +ox, oy: +oy, rows }
        }
        out[secKey] = grp
      }
      out.props.beamR = mirrorFrame(out.props.beamL, 16)
      for (const k of ['sirenDim', 'sirenL', 'sirenF', 'sirenR', 'beamL', 'beamR', 'beamF']) {
        out.props[k + 'B'] = recolorFrame(out.props[k], { L: 'A', H: 'E', x: 'C', j: 'i', J: 'I' })
      }
      return out
    }
    const WHALE_ATLAS = decodeAtlas(WHALE_ATLAS_RAW)

    const SYM_SET = new WeakSet(Object.values(WHALE_ATLAS.syms))
    const BLINKABLE = new Set(['idle', 'walk'])
    const BLINK_SINGLE = ['half', 'closed', 'half']
    const BLINK_DOUBLE = ['half', 'closed', 'half', 'closed', 'half']

    function shiftFrame(fr, dx, dy) {
      if (!fr || (!dx && !dy)) return fr
      return { ...fr, ox: fr.ox + dx, oy: fr.oy + dy }
    }

    /** 根据宿主阶段解析黑曜小鲸鱼的基础姿势。 */
    function resolveWhaleBasePose(doc, auraPhase) {
      if (auraPhase === 'error') return 'siren'
      if (auraPhase === 'awaiting') return 'worry'
      if (auraPhase === 'running') {
        const thinkingNode = doc?.querySelector?.('[data-variant="think"][data-state="running"]')
        return thinkingNode ? 'think' : 'write'
      }
      return 'idle'
    }

    /**
     * 构建指定姿势与帧序号的小鲸鱼像素图层序列（1:1 遵循原版 WHALE_PARTS 图层叠序）。
     * @param {string} poseKey 姿势键。
     * @param {number} tickIdx 全局 100ms 步进序号。
     * @param {object} [opts] 附加选项（clipTick、blinkStage、breath、tailFlick、finFlap、eyeScan、dir、sym）。
     */
    function buildWhaleLayers(poseKey, tickIdx = 0, opts = {}) {
      const A = WHALE_ATLAS
      const lt = Number(opts.clipTick ?? tickIdx)
      const frameMod = tickIdx % 2
      const clipMod = lt % 2
      const phase4 = tickIdx % 4

      const s = {
        shadow: opts.noShadow ? null : 'w12',
        body: 'stand',
        eyes: opts.eyeScan === -1 ? 'openL' : opts.eyeScan === 1 ? 'openR' : 'open',
        paws: 'none',
        tail: opts.reduced ? 'up' : Math.floor(tickIdx / 3) % 2 ? 'sway' : 'up',
        mouth: null,
        prop1: null,
        prop2: null,
        sym: opts.sym || null,
        sink: 0,
      }

      switch (poseKey) {
        case 'idle': {
          if (opts.tailFlick) s.tail = 'puff'
          if (opts.finFlap) s.paws = 'flap'
          if (opts.breath) {
            s.body = 'squash'
            if (s.shadow) s.shadow = 'w14'
          }
          break
        }
        case 'walk': {
          const b = Math.floor(tickIdx / 2) % 4
          if (b % 2 === 0) s.sink = -1
          s.body = opts.dir === 'left' ? 'turnL' : 'turnR'
          s.paws = b < 2 ? 'flap' : 'none'
          s.tail = b < 2 ? 'puff' : 'sway'
          break
        }
        case 'whaleSpout': {
          s.body = clipMod ? 'squash' : 'stand'
          s.eyes = 'happy'
          s.paws = clipMod ? 'cheer' : 'up'
          s.tail = 'puff'
          s.prop1 = ['whaleSpout0', 'whaleSpout1', 'whaleSpout2'][lt % 3]
          break
        }
        case 'pet':
        case 'happy': {
          s.body = frameMod ? 'squash' : 'stand'
          s.eyes = 'happy'
          s.paws = 'cheer'
          s.tail = frameMod ? 'up' : 'puff'
          s.prop1 = frameMod ? 'whaleSpout1' : 'whaleSpout0'
          if (!s.sym) s.sym = poseKey === 'pet' ? 'heart' : 'spark'
          break
        }
        case 'think': {
          s.body = Math.floor(tickIdx / 6) % 2 ? 'turnL' : 'stand'
          s.eyes = Math.floor(tickIdx / 5) % 2 ? 'openL' : 'half'
          s.tail = Math.floor(tickIdx / 4) % 2 ? 'curl' : 'sway'
          s.paws = 'none'
          if (tickIdx % 16 < 6) s.sym = 'tilde'
          break
        }
        case 'write': {
          s.body = frameMod ? 'stand' : 'turnR'
          s.paws = frameMod ? 'write1' : 'write2'
          s.tail = frameMod ? 'sway' : 'curl'
          s.prop1 = 'sheet'
          s.prop2 = frameMod ? 'quill1' : 'quill2'
          break
        }
        case 'worry': {
          s.eyes = clipMod ? 'half' : 'squint'
          s.paws = 'tuck'
          s.tail = 'curl'
          s.sym = 'sweat'
          break
        }
        case 'siren': {
          const bSuffix = Math.floor(lt / 6) % 2 ? 'B' : ''
          const i = lt % 4
          const bn = ['beamL', 'beamF', 'beamR', null][i]
          s.body = clipMod ? 'squash' : 'stand'
          s.eyes = 'wide'
          s.paws = 'cheer'
          s.tail = 'puff'
          s.prop1 = ['sirenL', 'sirenF', 'sirenR', 'sirenDim'][i] + bSuffix
          s.prop2 = bn ? bn + bSuffix : null
          s.sym = clipMod ? 'bang' : 'sweat'
          break
        }
        case 'sleep':
        case 'loaf': {
          s.shadow = 'w14'
          s.body = 'loaf'
          s.paws = 'tuck'
          s.eyes = 'loafShut'
          s.tail = 'loaf'
          const zIdx = Math.floor(tickIdx / 5) % 4
          if (zIdx < 3) s.sym = `dozeZ${zIdx}`
          else s.sym = (Math.floor(tickIdx / 5) % 2) ? 'sleepBubble1' : 'sleepBubble0'
          break
        }
        case 'yawn': {
          s.eyes = lt >= 2 && lt < 9 ? 'shut' : 'half'
          s.mouth = lt >= 2 && lt < 9 ? 'yawn' : 'small'
          s.tail = lt >= 2 && lt < 9 ? 'puff' : 'curl'
          if (lt >= 4 && lt < 9) s.sym = 'tilde'
          break
        }
        case 'stretch': {
          s.body = 'stretch'
          s.eyes = 'shut'
          s.paws = 'up'
          s.tail = 'puff'
          s.sym = 'tilde'
          break
        }
        case 'squash': {
          s.shadow = 'w14'
          s.body = 'squash'
          s.eyes = 'half'
          s.paws = 'tuck'
          s.tail = 'curl'
          break
        }
        case 'dangle': {
          s.shadow = null
          s.body = phase4 % 2 ? 'leanL' : 'leanR'
          s.eyes = 'wide'
          s.paws = phase4 % 2 ? 'up' : 'cheer'
          s.tail = phase4 % 2 ? 'puff' : 'sway'
          s.sym = 'sweat'
          break
        }
        default:
          break
      }

      let eyes = A.eyes[s.eyes] || A.eyes.open
      if (opts.blinkStage && BLINKABLE.has(poseKey)) {
        const dx = s.eyes === 'openL' ? -1 : s.eyes === 'openR' ? 1 : 0
        eyes = shiftFrame(opts.blinkStage === 'half' ? A.eyes.half : A.eyes.blink, dx, 0)
      }

      const sh = (fr) => (s.sink ? shiftFrame(fr, 0, s.sink) : fr)
      return [
        s.shadow ? A.shadow[s.shadow] : null,
        sh(A.tail[s.tail]),
        sh(A.body[s.body]),
        sh(s.mouth ? A.mouth[s.mouth] : null),
        sh(eyes),
        sh(A.paws[s.paws]),
        s.prop1 ? A.props[s.prop1] : null,
        s.prop2 ? A.props[s.prop2] : null,
        s.sym ? A.syms[s.sym] : null,
      ].filter(Boolean)
    }

    /** 渲染小鲸鱼像素图层到 Canvas，带整数设备像素对齐与底部棱镜柔光折射。 */
    function drawWhaleCanvas(canvas, layers, opts = {}) {
      const ctx = canvas?.getContext?.('2d')
      if (!ctx) return false
      const dpr = Math.max(1, Number(opts.dpr) || 1)
      const targetW = Math.round(WHALE_CANVAS_W * dpr)
      const targetH = Math.round(WHALE_CANVAS_H * dpr)
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, WHALE_CANVAS_W, WHALE_CANVAS_H)
      ctx.imageSmoothingEnabled = false

      const mirror = Boolean(opts.mirror)
      const tyPx = Math.round((Number(opts.tyPx) || 0) / WHALE_PX) * WHALE_PX
      const anchorX = (WHALE_OX + 8) * WHALE_PX

      const grounded = []
      const body = []
      const syms = []
      for (const l of layers) {
        if (!l || !l.rows?.length) continue
        if (l.grounded) grounded.push(l)
        else if (SYM_SET.has(l)) syms.push(l)
        else body.push(l)
      }

      const paintSet = (list) => {
        let lastFill = ''
        for (const part of list) {
          for (let ry = 0; ry < part.rows.length; ry += 1) {
            const row = part.rows[ry]
            const py = (WHALE_OY + part.oy + ry) * WHALE_PX
            for (let rx = 0; rx < row.length; rx += 1) {
              const ch = row[rx]
              if (ch === '.' || ch === ' ') continue
              const color = WHALE_PALETTE[ch]
              if (!color) continue
              let run = 1
              while (rx + run < row.length && row[rx + run] === ch) run += 1
              if (color !== lastFill) {
                ctx.fillStyle = color
                lastFill = color
              }
              ctx.fillRect((WHALE_OX + part.ox + rx) * WHALE_PX, py, WHALE_PX * run, WHALE_PX)
              rx += run - 1
            }
          }
        }
      }

      const flipCtx = () => {
        ctx.translate(anchorX, 0)
        ctx.scale(-1, 1)
        ctx.translate(-anchorX, 0)
      }

      if (grounded.length) {
        ctx.save()
        if (mirror) flipCtx()
        paintSet(grounded)
        ctx.restore()
      }

      ctx.save()
      ctx.translate(0, tyPx)
      if (mirror) {
        ctx.save()
        flipCtx()
        paintSet(body)
        ctx.restore()
        if (syms.length) {
          const unflippedSyms = syms.map((s) => {
            const w = Math.max(1, ...s.rows.map((r) => r.length))
            return { ...s, ox: 16 - (s.ox + w) }
          })
          paintSet(unflippedSyms)
        }
      } else {
        paintSet(body)
        paintSet(syms)
      }

      // 底沿 Prism Rim 柔和反光（1:1 复刻原版 rimPainter 鲸腹折射质感）
      const rimLevel = Number(opts.rimLevel ?? 0.55)
      if (rimLevel > 0 && typeof ctx.createRadialGradient === 'function') {
        const pal = RIM_RGB_BY_ACCENT[opts.accent] || RIM_RGB_BY_ACCENT.default
        const by = (WHALE_OY + 10) * WHALE_PX
        const gx = (WHALE_OX + 8) * WHALE_PX
        ctx.save()
        ctx.globalCompositeOperation = 'source-atop'
        const g1 = ctx.createRadialGradient(gx, by + 2, 0, gx, by + 2, 34)
        g1.addColorStop(0, `rgba(${pal[0]},${(0.28 * rimLevel).toFixed(3)})`)
        g1.addColorStop(0.5, `rgba(${pal[1]},${(0.12 * rimLevel).toFixed(3)})`)
        g1.addColorStop(1, `rgba(${pal[1]},0)`)
        ctx.fillStyle = g1
        ctx.fillRect(0, Math.max(0, by - 28), WHALE_CANVAS_W, 28)
        ctx.restore()
      }

      ctx.restore()
      return true
    }

    /**
     * 挂载黑曜棱镜原版方块像素小鲸鱼到输入框（或排队消息/待办卡片）顶沿。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     * @param {object} auraCtrl 对话极光状态控制器。
     */
    function mountMascot(doc, prefsCtrl, auraCtrl) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)

      const host = doc.createElement('span')
      host.id = 'op-mascot-host'
      host.className = 'op-prism-whale'
      host.setAttribute('aria-hidden', 'true')

      const canvas = doc.createElement('canvas')
      canvas.className = 'op-whale-canvas'
      canvas.width = WHALE_CANVAS_W
      canvas.height = WHALE_CANVAS_H
      host.appendChild(canvas)

      const hit = doc.createElement('span')
      hit.className = 'op-whale-hit'
      hit.setAttribute('title', '黑曜小鲸鱼（轻点喷水 / 连点欢呼 / 拖动摆放）')
      host.appendChild(hit)

      let disposed = false
      let tickIdx = 0
      let tickTimer = null
      let mountObserver = null
      let lastAuraPhase = auraCtrl?.getPhase?.() || 'idle'
      let lastActivityAt = Date.now()
      let lastFrameSig = ''

      // 水平相对右缘偏移（px，默认距右沿 14px，支持漫步与拖动）
      let rightOffsetPx = 14
      let facingLeft = false
      let tyPx = 0

      // 自主动画与微动作状态
      let override = null // { pose, startTick, endTick, sym? }
      let walkState = null // { dir: -1|1, remainingTicks: number }
      let blinkSeq = null
      let blinkIdx = 0
      let nextBlinkTick = 26
      let nextIdleActionTick = 65
      let nextAmbientTick = 120
      let tailFlickUntil = 0
      let finFlapUntil = 0
      let eyeScan = 0
      let eyeScanUntil = 0
      let clickCount = 0
      let clickResetAt = 0
      let hoverRubCount = 0
      let lastRubX = 0
      let lastRubDir = 0
      let hoverActive = false
      let dragState = null // { pointerId, startX, startRight, moved }

      function isEnabled() {
        const p = prefsCtrl?.get?.()
        return p?.mascot !== 'off'
      }

      function isReducedMotion() {
        const p = prefsCtrl?.get?.()
        if (p?.performanceMode === 'performance') return true
        try {
          return Boolean(win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
        } catch {
          return false
        }
      }

      function isWindowSleeping() {
        if (doc.hidden) return true
        if (doc.body?.getAttribute?.('data-op-win-blur') === '1') return true
        return false
      }

      function getMaxRightOffset() {
        const parent = host.parentNode
        const w = typeof parent?.getBoundingClientRect === 'function' ? parent.getBoundingClientRect().width : 0
        if (w > 180) return Math.max(24, Math.round(w - WHALE_CANVAS_W - 12))
        return 240
      }

      function applyPosition() {
        const clamped = Math.max(4, Math.min(getMaxRightOffset(), Math.round(rightOffsetPx)))
        rightOffsetPx = clamped
        host.style.right = `${clamped}px`
      }

      function findMountTarget() {
        const queueDock = doc.querySelector?.('[data-queue-dock]')
        const queuePanel = queueDock?.firstElementChild || queueDock?.children?.[0] || null
        if (queuePanel) return queuePanel
        const todoPanel = doc.querySelector?.('[data-testid="todo-panel"]')
        if (todoPanel) return todoPanel
        return doc.querySelector?.('[data-composer-card]') || null
      }

      function ensureMounted() {
        if (!isEnabled()) {
          host.style.display = 'none'
          return false
        }
        const target = findMountTarget()
        if (!target) {
          host.style.display = 'none'
          return false
        }
        if (host.parentNode !== target) {
          target.appendChild(host)
        }
        host.style.display = ''
        applyPosition()
        return true
      }

      function startOverride(pose, durationTicks, sym = null) {
        override = { pose, startTick: tickIdx, endTick: tickIdx + durationTicks, sym }
        walkState = null
      }

      function noteActivity() {
        const wasSleeping = !override && Date.now() - lastActivityAt >= SLEEP_AFTER_MS && lastAuraPhase === 'idle'
        lastActivityAt = Date.now()
        if (wasSleeping) {
          startOverride('yawn', 11)
        }
      }

      function resolveCurrentPose() {
        if (dragState?.moved) {
          return { pose: 'dangle', clipTick: tickIdx, sym: 'sweat' }
        }
        if (override) {
          if (tickIdx >= override.endTick) {
            const finished = override.pose
            override = null
            if (finished === 'yawn') {
              startOverride('stretch', 8)
              return { pose: 'stretch', clipTick: 0, sym: null }
            }
          } else {
            return { pose: override.pose, clipTick: tickIdx - override.startTick, sym: override.sym }
          }
        }

        const basePose = resolveWhaleBasePose(doc, lastAuraPhase)
        if (basePose !== 'idle') {
          walkState = null
          return { pose: basePose, clipTick: tickIdx, sym: null }
        }

        if (Date.now() - lastActivityAt >= SLEEP_AFTER_MS) {
          walkState = null
          return { pose: 'sleep', clipTick: tickIdx, sym: null }
        }

        if (walkState) {
          return { pose: 'walk', clipTick: tickIdx, sym: null }
        }

        return { pose: 'idle', clipTick: tickIdx, sym: null }
      }

      function stepAutonomy() {
        if (dragState?.moved || isReducedMotion()) return

        // 眨眼状态机
        if (blinkSeq) {
          blinkIdx += 1
          if (blinkIdx >= blinkSeq.length) {
            blinkSeq = null
            blinkIdx = 0
            nextBlinkTick = tickIdx + 24 + Math.floor(Math.random() * 28)
          }
        } else if (tickIdx >= nextBlinkTick) {
          blinkSeq = Math.random() < 0.24 ? BLINK_DOUBLE : BLINK_SINGLE
          blinkIdx = 0
        }

        // 空闲时自主微动作（尾拍浪 / 摆鳍 / 东张西望）
        if (!override && lastAuraPhase === 'idle' && Date.now() - lastActivityAt < SLEEP_AFTER_MS) {
          if (walkState) {
            walkState.remainingTicks -= 1
            const step = walkState.dir * 2.4
            const maxR = Math.min(getMaxRightOffset(), 180)
            const nextR = rightOffsetPx - step
            if (nextR < 10 || nextR > maxR || walkState.remainingTicks <= 0) {
              walkState = null
              nextAmbientTick = tickIdx + 130 + Math.floor(Math.random() * 120)
            } else {
              rightOffsetPx = nextR
              facingLeft = walkState.dir < 0
              applyPosition()
            }
          } else {
            if (tickIdx >= nextIdleActionTick) {
              nextIdleActionTick = tickIdx + 55 + Math.floor(Math.random() * 45)
              const r = Math.random()
              if (r < 0.36) tailFlickUntil = tickIdx + 5
              else if (r < 0.68) finFlapUntil = tickIdx + 5
              else {
                eyeScan = r < 0.84 ? -1 : 1
                eyeScanUntil = tickIdx + 10
              }
            }
            if (tickIdx >= nextAmbientTick) {
              nextAmbientTick = tickIdx + 140 + Math.floor(Math.random() * 110)
              if (Math.random() < 0.45) {
                startOverride('whaleSpout', 15)
              } else {
                const preferLeft = rightOffsetPx < 70
                const dir = preferLeft ? -1 : (rightOffsetPx > 140 ? 1 : (Math.random() < 0.5 ? -1 : 1))
                walkState = { dir, remainingTicks: 14 + Math.floor(Math.random() * 16) }
                facingLeft = dir < 0
              }
            }
          }
        }

        if (eyeScan !== 0 && tickIdx >= eyeScanUntil) eyeScan = 0
      }

      function renderFrame(force = false) {
        if (disposed) return
        if (!ensureMounted()) return

        const reduced = isReducedMotion()
        const { pose, clipTick, sym } = resolveCurrentPose()
        const breath = pose === 'idle' && !reduced && (tickIdx % 26 >= 12 && tickIdx % 26 < 17)
        const blinkStage = blinkSeq && !reduced ? blinkSeq[blinkIdx] : null

        const layers = buildWhaleLayers(pose, tickIdx, {
          clipTick,
          sym,
          reduced,
          breath,
          blinkStage,
          tailFlick: tickIdx < tailFlickUntil,
          finFlap: tickIdx < finFlapUntil,
          eyeScan,
          dir: facingLeft ? 'left' : 'right',
        })

        const rawAccent = prefsCtrl?.get?.()?.accentTone || 'follow'
        const accent = rawAccent === 'follow'
          ? (prefsCtrl?.get?.()?.palette === 'warm' ? 'warm' : 'default')
          : rawAccent
        const rimLevel = hoverActive ? 0.92 : 0.48
        const dpr = Math.max(1, Number(win?.devicePixelRatio) || 1)
        const sig = `${pose}|${clipTick % 24}|${blinkStage || ''}|${breath ? 1 : 0}|${eyeScan}|${facingLeft ? 1 : 0}|${tyPx}|${accent}|${rimLevel}|${dpr}|${layers.length}|${tickIdx < tailFlickUntil ? 1 : 0}|${tickIdx < finFlapUntil ? 1 : 0}`

        host.setAttribute('data-animation', pose)
        host.setAttribute('data-ready', '1')

        if (!force && sig === lastFrameSig) return
        lastFrameSig = sig

        drawWhaleCanvas(canvas, layers, {
          dpr,
          mirror: facingLeft,
          tyPx,
          accent,
          rimLevel,
        })
      }

      function tick() {
        if (disposed) return
        if (!isEnabled()) {
          ensureMounted()
          return
        }
        if (!isWindowSleeping()) {
          tickIdx += 1
          stepAutonomy()
          renderFrame(false)
        }
      }

      function syncTimer() {
        if (tickTimer) {
          clearInterval(tickTimer)
          tickTimer = null
        }
        if (disposed || !isEnabled() || isWindowSleeping() || isReducedMotion()) {
          renderFrame(true)
          return
        }
        if (typeof setInterval === 'function') {
          tickTimer = setInterval(tick, TICK_MS)
          tickTimer?.unref?.()
        }
        renderFrame(true)
      }

      // ---- 交互事件（轻点喷水 / 连点欢呼 / 悬停轻抚 / 拎起拖放） ----
      const onPointerEnter = () => {
        hoverActive = true
        hoverRubCount = 0
        lastRubX = 0
        lastRubDir = 0
        renderFrame(true)
      }

      const onPointerLeave = () => {
        hoverActive = false
        hoverRubCount = 0
        renderFrame(true)
      }

      const onPointerDown = (ev) => {
        if (ev.button !== undefined && ev.button !== 0) return
        noteActivity()
        dragState = {
          pointerId: ev.pointerId,
          startX: Number(ev.clientX) || 0,
          startRight: rightOffsetPx,
          moved: false,
        }
        hit.setPointerCapture?.(ev.pointerId)
        startOverride('squash', 3)
        renderFrame(true)
      }

      const onPointerMove = (ev) => {
        const cx = Number(ev.clientX) || 0
        if (dragState && (dragState.pointerId === undefined || ev.pointerId === dragState.pointerId)) {
          const dx = cx - dragState.startX
          if (!dragState.moved && Math.abs(dx) >= 6) {
            dragState.moved = true
            tyPx = -9
          }
          if (dragState.moved) {
            rightOffsetPx = dragState.startRight - dx
            facingLeft = dx < 0
            applyPosition()
            renderFrame(true)
          }
          return
        }

        // 悬停来回轻抚触发开心喷水 + 飘心
        if (hoverActive && !override && lastAuraPhase === 'idle') {
          if (lastRubX) {
            const dx = cx - lastRubX
            if (Math.abs(dx) >= 5) {
              const dir = dx > 0 ? 1 : -1
              if (lastRubDir && dir !== lastRubDir) {
                hoverRubCount += 1
                if (hoverRubCount >= 3) {
                  hoverRubCount = 0
                  noteActivity()
                  startOverride('pet', 14, 'heart')
                  renderFrame(true)
                }
              }
              lastRubDir = dir
              lastRubX = cx
            }
          } else {
            lastRubX = cx
          }
        }
      }

      const endDrag = (ev) => {
        if (!dragState) return
        const wasMoved = dragState.moved
        hit.releasePointerCapture?.(ev?.pointerId)
        dragState = null
        tyPx = 0
        if (wasMoved) {
          startOverride('squash', 4)
          renderFrame(true)
          return
        }
        const now = Date.now()
        if (now > clickResetAt) clickCount = 0
        clickCount += 1
        clickResetAt = now + 900
        if (clickCount >= 3) {
          clickCount = 0
          startOverride('happy', 18, 'spark')
        } else {
          startOverride('pet', 14, 'heart')
        }
        renderFrame(true)
      }

      const onUserActivity = () => {
        if (!disposed) noteActivity()
      }

      const onVisibilityOrFocus = () => {
        if (!disposed) syncTimer()
      }

      hit.addEventListener('pointerenter', onPointerEnter)
      hit.addEventListener('pointerleave', onPointerLeave)
      hit.addEventListener('pointerdown', onPointerDown)
      hit.addEventListener('pointermove', onPointerMove)
      hit.addEventListener('pointerup', endDrag)
      hit.addEventListener('pointercancel', endDrag)

      doc.addEventListener?.('keydown', onUserActivity, true)
      doc.addEventListener?.('visibilitychange', onVisibilityOrFocus)
      win?.addEventListener?.('focus', onVisibilityOrFocus)
      win?.addEventListener?.('blur', onVisibilityOrFocus)

      const unsubAura = auraCtrl?.subscribe?.((phase) => {
        const prev = lastAuraPhase
        lastAuraPhase = phase || 'idle'
        if (lastAuraPhase !== 'idle') noteActivity()
        if (prev === 'running' && lastAuraPhase === 'idle') {
          startOverride('whaleSpout', 18, 'heart')
        } else if (lastAuraPhase === 'error') {
          startOverride('siren', 32)
        }
        renderFrame(true)
      })

      const unsubPrefs = prefsCtrl?.subscribe?.(() => {
        syncTimer()
      })

      if (typeof MutationObserver === 'function' && doc.body) {
        mountObserver = new MutationObserver(() => {
          if (disposed) return
          const expected = findMountTarget()
          if (expected && host.parentNode !== expected) {
            ensureMounted()
            renderFrame(true)
          }
        })
        mountObserver.observe(doc.body, { childList: true, subtree: true })
      }

      syncTimer()

      function dispose() {
        if (disposed) return
        disposed = true
        if (tickTimer) {
          clearInterval(tickTimer)
          tickTimer = null
        }
        mountObserver?.disconnect?.()
        mountObserver = null
        unsubAura?.()
        unsubPrefs?.()
        hit.removeEventListener('pointerenter', onPointerEnter)
        hit.removeEventListener('pointerleave', onPointerLeave)
        hit.removeEventListener('pointerdown', onPointerDown)
        hit.removeEventListener('pointermove', onPointerMove)
        hit.removeEventListener('pointerup', endDrag)
        hit.removeEventListener('pointercancel', endDrag)
        doc.removeEventListener?.('keydown', onUserActivity, true)
        doc.removeEventListener?.('visibilitychange', onVisibilityOrFocus)
        win?.removeEventListener?.('focus', onVisibilityOrFocus)
        win?.removeEventListener?.('blur', onVisibilityOrFocus)
        host.remove()
      }

      return { tick: () => { ensureMounted(); renderFrame(true) }, dispose }
    }

    /* === ui-motion.js === */
    /**
     * 全站宿主原生弹层「退场淡出」引擎（Ghost Fade-Out）。
     *
     * 宿主 React 弹层（如 `/` 指令菜单、`+` 添加菜单、侧栏筛选/排序下拉菜单、右键菜单、
     * 对话框与 Tooltip）在关闭时会直接 unmount DOM 节点，纯 CSS 无法播放退场动画。
     * 本模块在不干扰 React 节点树的前提下：
     * 1. 追踪活跃原生弹层的最新屏幕包围盒；
     * 2. 在弹层被卸载瞬间克隆一份不可交互的纯视觉残影到独立覆盖层原位；
     * 3. 播放 165ms 柔和淡出 + 轻滑缩放动画后立即销毁，实现全站一致的双向淡入淡出体验。
     */

    const UIM_POPUP_SELECTOR = '[data-trigger-menu], [data-queue-dock], [data-testid="todo-panel"], [role="menu"], [role="dialog"], [role="alertdialog"], [role="tooltip"]'
    const UIM_EXIT_MS = 190
    const UIM_MAX_GHOSTS = 4

    /** 判断节点是否为需要托管退场淡出的宿主原生弹层（排除本插件自带双向动效的弹层）。 */
    function isHostAnimatedPopup(node) {
      if (!node || typeof node.matches !== 'function') return false
      const id = String(node.id || '')
      if (id.startsWith('op-')) return false
      if (node.className && String(node.className).includes('op-motion-ghost')) return false
      try {
        if (!node.matches(UIM_POPUP_SELECTOR)) return false
      } catch {
        return false
      }
      // 排除被本插件原生弹层内部包裹的子节点
      if (node.closest?.('[id^="op-"], #op-motion-ghost-layer')) return false
      return true
    }

    /** 从被新增/移除的 DOM 子树中提取顶层匹配的宿主弹层节点。 */
    function collectTopPopups(root) {
      if (!root || typeof root.querySelectorAll !== 'function') return []
      if (isHostAnimatedPopup(root)) return [root]
      const found = [...(root.querySelectorAll(UIM_POPUP_SELECTOR) || [])].filter(isHostAnimatedPopup)
      if (found.length <= 1) return found
      // 仅保留最外层，避免 dialog 内嵌 menu 时重复克隆
      return found.filter((el) => !found.some((other) => other !== el && other.contains?.(el)))
    }

    /**
     * 挂载全站弹层退场淡出引擎。
     * @param {Document} doc 文档对象。
     * @param {object} prefsCtrl 偏好控制器。
     */
    function mountUiMotion(doc, prefsCtrl) {
      const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
      const ghostLayer = doc.createElement('div')
      ghostLayer.id = 'op-motion-ghost-layer'
      ghostLayer.setAttribute('aria-hidden', 'true')
      doc.body.appendChild(ghostLayer)

      const activePopups = new Set()
      const rectMap = new WeakMap()
      const activeGhosts = new Set()
      const timers = new Set()
      let disposed = false

      function isEnabled() {
        if (disposed || doc.hidden) return false
        const p = prefsCtrl?.get?.() || {}
        if (p.performanceMode === 'performance') return false
        if (win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false
        return true
      }

      function clearGhosts() {
        for (const g of activeGhosts) {
          try { g.remove() } catch { /* 忽略 */ }
        }
        activeGhosts.clear()
      }

      function snapshotRect(el) {
        if (!el || typeof el.getBoundingClientRect !== 'function') return
        try {
          const r = el.getBoundingClientRect()
          if (r && r.width >= 24 && r.height >= 20) {
            const dir = (el.hasAttribute?.('data-trigger-menu') || el.hasAttribute?.('data-queue-dock') || el.getAttribute?.('data-testid') === 'todo-panel')
              ? 'up'
              : 'down'
            rectMap.set(el, {
              left: r.left,
              top: r.top,
              width: r.width,
              height: r.height,
              dir,
            })
          }
        } catch { /* 忽略测绘异常 */ }
      }

      function snapshotAllActive() {
        for (const el of [...activePopups]) {
          if (!el.isConnected) {
            activePopups.delete(el)
            continue
          }
          snapshotRect(el)
        }
      }

      function registerPopup(el) {
        activePopups.add(el)
        if (typeof win?.requestAnimationFrame === 'function') {
          win.requestAnimationFrame(() => {
            if (!disposed && el.isConnected) snapshotRect(el)
          })
        } else {
          snapshotRect(el)
        }
      }

      function stripInteractiveAttrs(node) {
        if (!node || typeof node.removeAttribute !== 'function') return
        node.removeAttribute('id')
        node.removeAttribute('autofocus')
        node.removeAttribute('tabindex')
        for (const child of node.children || []) stripInteractiveAttrs(child)
      }

      function spawnExitGhost(el) {
        if (!isEnabled()) return
        const rect = rectMap.get(el)
        rectMap.delete(el)
        if (!rect || rect.width < 24 || rect.height < 20) return
        // 超过视口大面积铺满的全屏模态背板不做小浮层残影，避免遮挡新页面
        const vw = win?.innerWidth || 1280
        const vh = win?.innerHeight || 800
        if (rect.width > vw * 0.9 && rect.height > vh * 0.9) return

        if (typeof el.cloneNode !== 'function') return
        const clone = el.cloneNode(true)
        stripInteractiveAttrs(clone)
        clone.setAttribute('aria-hidden', 'true')
        clone.setAttribute('data-dir', rect.dir)
        clone.className = `${clone.className ? `${clone.className} ` : ''}op-motion-ghost`

        // 清除原内联定位与 transform，用卸载前精确屏幕坐标固定残影位置
        clone.style.position = 'fixed'
        clone.style.left = `${Math.round(rect.left)}px`
        clone.style.top = `${Math.round(rect.top)}px`
        clone.style.right = 'auto'
        clone.style.bottom = 'auto'
        clone.style.width = `${Math.round(rect.width)}px`
        clone.style.height = `${Math.round(rect.height)}px`
        clone.style.transform = 'none'

        // 控制残影数量上限，避免快速连点叠影
        while (activeGhosts.size >= UIM_MAX_GHOSTS) {
          const oldest = activeGhosts.values().next().value
          if (!oldest) break
          oldest.remove()
          activeGhosts.delete(oldest)
        }

        ghostLayer.appendChild(clone)
        activeGhosts.add(clone)

        const triggerExit = () => {
          if (disposed || !clone.isConnected) return
          clone.setAttribute('data-exit', '1')
        }
        if (typeof win?.requestAnimationFrame === 'function') {
          win.requestAnimationFrame(() => win.requestAnimationFrame(triggerExit))
        } else {
          triggerExit()
        }

        const setT = typeof win?.setTimeout === 'function' ? win.setTimeout.bind(win) : (typeof setTimeout === 'function' ? setTimeout : null)
        if (setT) {
          const tid = setT(() => {
            timers.delete(tid)
            activeGhosts.delete(clone)
            try { clone.remove() } catch { /* 忽略 */ }
          }, UIM_EXIT_MS)
          timers.add(tid)
        }
      }

      // 在用户点击或按 Esc 关闭菜单前的捕获阶段刷新一次坐标，确保滚动/缩放后残影位置 100% 精准
      const onCaptureAction = () => {
        if (activePopups.size > 0) snapshotAllActive()
      }
      doc.addEventListener?.('pointerdown', onCaptureAction, true)
      doc.addEventListener?.('keydown', onCaptureAction, true)

      const MO = win?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null)
      let observer = null
      if (MO && doc.body) {
        observer = new MO((mutations) => {
          if (disposed) return
          let sawAddedPopup = false
          for (const m of mutations) {
            if (m.target === ghostLayer) continue
            for (const node of m.addedNodes || []) {
              if (node === ghostLayer) continue
              const added = collectTopPopups(node)
              if (added.length > 0) {
                sawAddedPopup = true
                for (const el of added) registerPopup(el)
              }
            }
            for (const node of m.removedNodes || []) {
              if (node === ghostLayer) continue
              const removed = collectTopPopups(node)
              for (const el of removed) {
                activePopups.delete(el)
                // 如果同一批次刚打开了新弹窗（如子菜单切换），不留旧残影叠影
                if (!sawAddedPopup) spawnExitGhost(el)
              }
            }
          }
          if (sawAddedPopup && activeGhosts.size > 0) clearGhosts()
        })
        try {
          observer.observe(doc.body, { childList: true, subtree: true })
        } catch { observer = null }
      }

      // 扫描挂载时已存在的活跃弹层
      for (const existing of collectTopPopups(doc.body)) registerPopup(existing)

      function dispose() {
        if (disposed) return
        disposed = true
        observer?.disconnect?.()
        doc.removeEventListener?.('pointerdown', onCaptureAction, true)
        doc.removeEventListener?.('keydown', onCaptureAction, true)
        const clrT = typeof win?.clearTimeout === 'function' ? win.clearTimeout.bind(win) : (typeof clearTimeout === 'function' ? clearTimeout : null)
        if (clrT) {
          for (const tid of timers) clrT(tid)
        }
        timers.clear()
        activePopups.clear()
        clearGhosts()
        ghostLayer.remove()
      }

      return {
        dispose,
        getGhostCount: () => activeGhosts.size,
      }
    }

    /* === prism-dock.js === */
    /**
     * 右侧 Prism Dock 控制中心（快捷键 Alt+Shift+P）。
     * 集中管理主题预设、棱镜强调色、光学特效开关、字体栈与三源余额遥测。
     */
    function mountPrismDock(doc, prefsCtrl, telemetryCtrl, modelPickerCtrl, fetchImpl = globalThis.fetch) {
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
            ['auto', '跟随系统'],
            ['dark', '深色'],
            ['light', '浅色'],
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

    /* === index.js === */
    /**
     * dsh-obsidian-prism 客户端主入口（原生 ESM，便于 Node 单测直接导入）。
     * 统一装配：黑曜材质样式、偏好同步、三源光学遥测、棱镜模型矩阵、动态光学引擎、丝滑光标、像素伴侣与 Prism Dock。
     */











    /** 安全调用模块挂载，防止单个可选子模块异常影响宿主页面。 */
    function safeMount(fn) {
      try {
        return fn()
      } catch (err) {
        try { console?.warn?.('[dsh-obsidian-prism] 模块挂载失败:', err) } catch { /* 忽略 */ }
        return null
      }
    }

    /**
     * 创建独立的客户端生命周期实例。
     * @param {{cssText?: string}} [bundleAssets] 构建脚本内联注入的样式文本；测试环境可手动传入。
     * @returns {{apply: Function, mount: Function, dispose: Function}}
     */
    function createClient(bundleAssets = {}) {
      const ROOT_ATTR = 'data-dsh-obsidian-prism'
      const STYLE_ID = 'dsh-obsidian-prism-core-css'
      let cleanup = null

      function dispose() {
        cleanup?.()
      }

      /**
       * 将黑曜棱镜全套能力挂载到目标文档。
       * @param {object} ctx Cordis 客户端上下文。
       * @param {Document} doc 浏览器文档对象（测试中可替换）。
       * @param {{fetchImpl?: Function, storage?: Storage, cssText?: string}} [runtimeOpts]
       * @returns {Function} 本次挂载的清理函数。
       */
      function mount(ctx, doc, runtimeOpts = {}) {
        if (cleanup) return cleanup
        const body = doc.body
        const previous = body.getAttribute(ROOT_ATTR)
        body.setAttribute(ROOT_ATTR, '1')

        const style = doc.createElement('style')
        style.id = STYLE_ID
        style.textContent = runtimeOpts.cssText ?? bundleAssets.cssText ?? ''
        doc.head.appendChild(style)

        const prefsCtrl = createPrefsController(doc, {
          ctx,
          fetchImpl: runtimeOpts.fetchImpl,
          storage: runtimeOpts.storage,
        })

        const hasRichDom = typeof body.appendChild === 'function'
        const telemetryCtrl = hasRichDom
          ? safeMount(() => mountTelemetryUi(doc, prefsCtrl, { fetchImpl: runtimeOpts.fetchImpl }))
          : null
        const convAuraCtrl = hasRichDom
          ? safeMount(() => mountConvAura(doc, prefsCtrl))
          : null
        let dockCtrl = null
        const homeStudioCtrl = hasRichDom
          ? safeMount(() => mountHomeStudio(doc, prefsCtrl, telemetryCtrl, {
              fetchImpl: runtimeOpts.fetchImpl,
              storage: runtimeOpts.storage,
              auraCtrl: convAuraCtrl,
              onOpenDock: (tab) => dockCtrl?.open(tab),
            }))
          : null
        const contextVialCtrl = hasRichDom
          ? safeMount(() => mountContextVial(doc, prefsCtrl, telemetryCtrl))
          : null
        const modelPickerCtrl = hasRichDom
          ? safeMount(() => mountModelPicker(doc, prefsCtrl, telemetryCtrl, {
              fetchImpl: runtimeOpts.fetchImpl,
              onOpenDock: () => dockCtrl?.open?.(),
            }))
          : null
        const prismRimCtrl = hasRichDom
          ? safeMount(() => mountPrismRim(doc, prefsCtrl))
          : null
        const smoothCaretCtrl = hasRichDom
          ? safeMount(() => mountSmoothCaret(doc, prefsCtrl))
          : null
        const mascotCtrl = hasRichDom
          ? safeMount(() => mountMascot(doc, prefsCtrl, convAuraCtrl))
          : null
        const uiMotionCtrl = hasRichDom
          ? safeMount(() => mountUiMotion(doc, prefsCtrl))
          : null
        dockCtrl = hasRichDom
          ? safeMount(() => mountPrismDock(doc, prefsCtrl, telemetryCtrl, modelPickerCtrl, runtimeOpts.fetchImpl))
          : null

        prefsCtrl.hydrateFromHost().catch(() => {})

        const win = doc.defaultView || (typeof window !== 'undefined' ? window : null)
        const runtimeApi = {
          version: '1.0.0',
          prefs: prefsCtrl,
          telemetry: telemetryCtrl,
          homeStudio: homeStudioCtrl,
          modelPicker: modelPickerCtrl,
          dock: dockCtrl,
          dispose,
        }
        if (win) win.__dshObsidianPrism = runtimeApi

        const release = () => {
          if (cleanup !== release) return
          cleanup = null
          for (const ctrl of [dockCtrl, uiMotionCtrl, mascotCtrl, smoothCaretCtrl, convAuraCtrl, prismRimCtrl, modelPickerCtrl, contextVialCtrl, homeStudioCtrl, telemetryCtrl, prefsCtrl]) {
            try { ctrl?.dispose?.() } catch { /* 忽略 */ }
          }
          style.remove()
          if (win && win.__dshObsidianPrism === runtimeApi) {
            try { delete win.__dshObsidianPrism } catch { win.__dshObsidianPrism = undefined }
          }
          if (body.getAttribute(ROOT_ATTR) === '1') {
            if (previous === null) body.removeAttribute(ROOT_ATTR)
            else body.setAttribute(ROOT_ATTR, previous)
          }
        }

        cleanup = release
        ctx?.effect?.(() => release)
        return release
      }

      function apply(ctx) {
        return mount(ctx, document)
      }

      return { apply, mount, dispose }
    }
    return createClient({ cssText: __OP_BUNDLE_CSS__ });
  }
});
