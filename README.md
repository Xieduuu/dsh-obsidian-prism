<div align="center">

# dsh-obsidian-prism

**将 Google Antigravity 的 [Obsidian Prism（黑曜棱镜）](https://github.com/RMvdesi/obsidian-prism) 风格与交互迁移至 DeepSeek Harness，并整合多渠道余额查询的一体化插件**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-60a5fa.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-34d399.svg)](#架构与开发)
[![Platform](https://img.shields.io/badge/Platform-DeepSeek%20Harness-60a5fa.svg)](#快速安装)
[![Upstream](https://img.shields.io/badge/Inspired%20by-RMvdesi%2Fobsidian--prism-8b5cf6.svg)](https://github.com/RMvdesi/obsidian-prism)

</div>

> **来源说明与致谢**：本项目的界面风格、首页统计仪表盘布局、实体上下文试管物理参数、推理滑块交互及部分视觉源码，借鉴并沿用了 [@RMvdesi](https://github.com/RMvdesi) 开源的 Google Antigravity 插件 [**obsidian-prism**](https://github.com/RMvdesi/obsidian-prism)。在其基础上，本项目基于 **DeepSeek Harness (`dsh`)** 原生官方的 Cordis 双端插件协议进行了适配重构（无需外部注入或守护进程），并原生整合了 DeepSeek、阿里云与 Kimi 的余额及 Token 统计功能。

---

## 效果预览

### 1. 首页统计面板（Home Studio）
汇总本地全历史会话与 Token 消耗，提供 182 天活动热力图、按项目/时间范围/计费口径筛选、模型趋势图与余额概览，自动适配小窗口高度。

![首页统计面板](docs/images/home-studio.jpg)

### 2. 上下文实体试管（Context Vial）
悬停或点击输入框下方统计栏任意按钮统一触发，展示当前会话的上下文窗口占用、系统/消息/工具占比、缓存命中率与生成速度。

![上下文实体试管](docs/images/context-vial.jpg)

### 3. 星场滑块模型菜单（Model Picker）
按模型来源清晰分组并展示厂商图标，支持通过滑块直接调节推理等级，底部联动显示可用余额与控制中心入口（快捷键 `Alt+M`）。

![星场滑块模型菜单](docs/images/model-picker.jpg)

### 4. 多源余额与今日 Token 遥测
无缝嵌入侧边栏底部，自动跟随当前对话所选模型来源显示对应余额；悬停展开全部已启用渠道明细与今日 Token 消耗。

<div align="center">
  <img src="docs/images/balance-popover.jpg" alt="多源余额与今日 Token 浮层" width="460" />
</div>

---

## 功能概览

- **主题与交互**：4 套深浅预设（Obsidian Dark / Warm Charcoal / Daylight Crystal / Warm Alabaster）、5 档强调色、Prism Rim 鼠标追光描边、输入框底沿可调极光（支持关闭）、排队消息独立浮岛与全站弹层淡入淡出。
- **首页统计面板**：增量扫描本地会话，支持 6 项核心指标、182 天热力图、模型 30/7 天堆叠柱状图与双栏展开视图。
- **上下文试管 & 模型菜单**：统一汇总上下文占用与缓存命中率；分组模型切换配合推理等级滑块。
- **多渠道余额一键配置**：内置 DeepSeek 官方钱包/API、阿里云 BSS（余额与代金券）、Kimi (Moonshot) 余额查询，支持在右侧控制中心直接填写保存，不需要的渠道可单独关闭隐藏。
- **零依赖原生插件**：不修改宿主任何核心文件，零第三方 npm 依赖，失焦自动休眠，禁用或卸载即可完全还原。

---

## 快速安装

> 环境要求：**DeepSeek Harness** 桌面端、**Node.js 18+**。

```bash
git clone https://github.com/Xieduuu/dsh-obsidian-prism.git
cd dsh-obsidian-prism

# 预览将执行的操作（可选）
node scripts/install.mjs --dry-run

# 自动探测 DSH_HOME 并完成挂载与启用（自动备份原 cordis.patch.yml）
node scripts/install.mjs
```

安装完成后，通过左上角菜单 **`应用` → `退出`**（或系统托盘右键退出）彻底重启一次 DeepSeek Harness 即可生效。

常用参数：

```bash
# 手动指定 DSH_HOME 或 profile（默认 desktop）
node scripts/install.mjs --dsh-home "/path/to/dsh-home" --profile desktop

# 干净卸载并恢复安装前配置
node scripts/install.mjs --uninstall

# 后续一键拉取最新版本并自动重建（也可在右侧控制中心底部直接点「检查更新 / 一键更新」）
npm run update
```

---

## 余额查询配置

插件无需配置余额即可正常使用全部外观、统计、试管与模型菜单功能。如需启用余额显示，点击右侧控制中心按钮（或按 `Alt+Shift+P`）切到 **「余额遥测」** Tab（或点击首页余额卡片上的 **`去配置 ›`**）直接填入即可：

| 渠道 | 配置方式 | 说明与安全建议 |
| :--- | :--- | :--- |
| **DeepSeek** | 默认自动读取 DeepSeek Harness 登录钱包 | 无需配置；未登录时也可在面板中可选填 `DEEPSEEK_API_KEY` |
| **阿里云** | 填入 `AccessKey ID` 与 `AccessKey Secret` | **建议**在阿里云 RAM 创建子账号，仅授予只读权限 **`AliyunBSSReadOnlyAccess`**，避免使用主账号密钥 |
| **Kimi (Moonshot)** | 填入 `Moonshot API Key` | 仅调用官方 `/v1/users/me/balance` 只读余额接口 |

**凭据安全说明**：
- 通过面板保存的密钥仅写入你本机 `<DSH_HOME>/dsh-obsidian-prism/credentials.json`（权限 `0o600`），**绝不写入插件代码目录**；
- 后端接口受宿主同源回环鉴权保护，前端仅获取脱敏掩码（如 `LTAI****xxxx`），不回传明文；
- 读取优先级：`控制中心本地配置` → `宿主凭据库 / 环境变量`（`ALIYUN_BILLING_AK`、`ALIYUN_BILLING_SK`、`MOONSHOTAI_CN_API_KEY`、`DEEPSEEK_API_KEY`）。

---

## 快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `Alt + Shift + P` | 打开 / 关闭右侧控制中心（Prism Dock） |
| `Alt + M` | 打开 / 关闭模型下拉菜单 |
| `Esc` | 关闭当前浮层或取消模型聚焦 |

---

## 架构与开发

```text
dsh-obsidian-prism/
├── lib/
│   ├── host/           # Node ESM 宿主后端（受鉴权路由、ACS3 签名、增量统计、本地凭据存储）
│   ├── client/         # 客户端源码与 styles/，打包输出为单文件 lib/client/dsh.js
│   └── assets/         # 内置静态资源
├── scripts/
│   ├── build.mjs       # 零依赖前端打包脚本
│   └── install.mjs     # 一键安装 / 卸载脚本
├── test/               # Node 原生测试套件（node --test）
├── cordis.patch.yml    # Cordis 插件声明
└── package.json
```

```bash
npm run build   # 重新打包 lib/client/dsh.js
npm test        # 运行全量单元测试
```

---

## 致谢

- 感谢 [@RMvdesi](https://github.com/RMvdesi) 的开源项目 [obsidian-prism](https://github.com/RMvdesi/obsidian-prism)，本项目在视觉设计、光学交互及部分前端组件实现上借鉴并沿用了其原版代码与思路。
- 感谢 DeepSeek Harness 提供的原生 Cordis 插件体系。

---

## 开源协议

本项目与上游 [obsidian-prism](https://github.com/RMvdesi/obsidian-prism) 保持一致，基于 [GNU General Public License v3.0 (GPL-3.0-only)](./LICENSE) 开源。
