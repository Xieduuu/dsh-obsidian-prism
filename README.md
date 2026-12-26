<div align="center">

# ◆ dsh-obsidian-prism

**黑曜棱镜 · DeepSeek Harness 桌面端 All-in-One 外观与光学遥测插件**

[![License: MIT](https://img.shields.io/badge/License-MIT-60a5fa.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-34d399.svg)](#架构与开发)
[![Platform](https://img.shields.io/badge/Platform-DeepSeek%20Harness-8b5cf6.svg)](#快速安装)

*Obsidian Prism 黑曜石光学美学 × 首页 Studio 统计仪表盘 × 实体物理上下文试管 × 多源余额一键配置 × 方块像素小鲸鱼*

</div>

---

## 视觉预览

### 首页 Studio 仪表盘与黑曜深海美学
顶部左对齐标题 + 100% 实体黑曜统计面板 + 182 天蓝紫热力图 + 自适应高度沉底输入框，背景保留纯净微光与高频跃海鲸鱼动效。

![首页全景预览](docs/images/home-overview.jpg)

### 统计卡片细节 & Prism Rim 零误差鼠标追光
支持按项目、时间范围（全部 / 30 天 / 7 天）、Token 口径（总计 / 计费）筛选，含 60+ 本名著字数趣味换算、模型堆叠趋势图与双栏展开模式；鼠标掠过边框时沿真实圆角精确点亮棱镜描边。

![首页统计卡片与鼠标追光](docs/images/home-studio-card.jpg)

### 实体黑曜输入框 & 底沿黑曜棱镜极光（Conv Aura）
进入正式对话后正文阅读区保持纯净深黑，仅在输入框背后透出柔和可调的三色棱镜底沿极光（支持 **关闭 / 微光 / 均衡 / 鲜明** 四档即时切换），并在思考、等待审批或报错时动态变色提示。

![输入框与底部棱镜极光](docs/images/composer-aura.jpg)

### 右侧控制中心（Prism Dock）& 黑曜原版像素小鲸鱼

<table>
  <tr>
    <td width="62%" align="center">
      <img src="docs/images/prism-dock.jpg" alt="Prism Dock 控制中心" width="100%" />
      <br />
      <sub><code>Alt+Shift+P</code> 一键呼出，集中管理配色、极光强度、桌宠与账户余额凭据</sub>
    </td>
    <td width="38%" align="center">
      <img src="docs/images/prism-whale.png" alt="黑曜原版方块像素小鲸鱼" width="180" />
      <br />
      <sub>PX=3 零黑描边纯方块像素小鲸鱼，支持喷水、写代码、打盹、轻抚、拎起拖放与排队消息自动爬顶</sub>
    </td>
  </tr>
</table>

---

## 核心特性

| 模块 | 能力说明 |
| :--- | :--- |
| **黑曜光学外观** | 4 套 Classic 预设（Obsidian Dark / Warm Charcoal / Daylight Crystal / Warm Alabaster）、5 档棱镜强调色、柔和圆角、无边框消息流与静谧绿轨 Diff，支持本地 Anthropic 字族切换 |
| **首页 Studio 仪表盘** | 全历史本地会话增量聚合，6 项 KPI、182 天活动热力图、名著换算、模型 30/7 天堆叠柱状图与贝塞尔趋势线、余额总览及双栏展开视图，自动适配任意小窗口高度 |
| **实体物理上下文试管** | 输入框下方统计三按钮统一触发实体玻璃试管浮层，内置物理流体摇晃、半透明液面、动态气泡、3D 景深星尘与实时点亮刻度标尺 |
| **星场滑块模型菜单** | `Alt+M` 随时呼出，按来源清晰分组、展示厂商图标，内置粒子加速思考程度滑块与双向淡入淡出动效 |
| **多源余额 & 一键配置** | 原生集成 DeepSeek 官方钱包 / API、阿里云 BSS（余额与代金券）、Kimi (Moonshot) 余额与今日 Token 消耗；左下角无缝融入侧栏并自动跟随当前模型来源显示对应余额；支持在控制中心可视化一键填写与脱敏管理 |
| **动态光学与低功耗** | CSS 环状遮罩 Prism Rim 零误差鼠标追光、输入框底沿 Conv Aura 语义极光、全站菜单双向淡入淡出、排队/待办独立双浮岛；窗口失焦或后台自动 0fps 休眠 |
| **零依赖原生插件架构** | 100% 走 DeepSeek Harness 官方 Cordis 双端插件协议，不修改宿主任何核心文件，零第三方 npm 依赖，禁用或卸载即零残留恢复 |

---

## 快速安装

> 环境要求：已安装 **DeepSeek Harness** 桌面端与 **Node.js 18+**。

### 方式一：一键安装脚本（推荐）

```bash
git clone https://github.com/Xieduuu/dsh-obsidian-prism.git
cd dsh-obsidian-prism

# 预览即将执行的操作（可选）
node scripts/install.mjs --dry-run

# 自动探测 DSH_HOME 并完成挂载与启用（自动备份原有 cordis.patch.yml）
node scripts/install.mjs
```

安装完成后，请通过左上角菜单 **`应用` → `退出`**（或系统托盘右键退出）彻底重启一次 DeepSeek Harness 即可生效。

常用参数：

```bash
# 手动指定 DSH_HOME 或 profile（默认 desktop）
node scripts/install.mjs --dsh-home "/path/to/dsh-home" --profile desktop

# 干净卸载并恢复安装前配置
node scripts/install.mjs --uninstall
```

### 方式二：手动挂载

1. 将本仓库目录软链接（Windows 下使用 Junction）或复制到 `<DSH_HOME>/profiles/desktop/node_modules/dsh-obsidian-prism`；
2. 在 `<DSH_HOME>/profiles/desktop/cordis.patch.yml` 中启用 `dsh-obsidian-prism`；
3. 彻底退出并重启 DeepSeek Harness。

---

## 余额查询一键配置

插件无需任何额外配置即可直接运行全部外观、统计、试管、模型菜单与小鲸鱼功能；如需同时查看账户余额，打开右侧控制中心（点击右侧菱形按钮或按 `Alt+Shift+P`）切到 **「余额遥测」** Tab（或点击首页余额卡片上的 **`去配置 ›`**），按需填入即可：

| 渠道 | 配置方式 | 安全建议与说明 |
| :--- | :--- | :--- |
| **DeepSeek** | 默认自动读取 DeepSeek Harness 登录钱包 | 无需配置；未登录时也可在面板中可选填入 `DEEPSEEK_API_KEY` |
| **阿里云（千问 / 百炼）** | 填入 `AccessKey ID` 与 `AccessKey Secret` | **强烈建议**在阿里云 RAM 控制台创建子账号，仅授予只读权限 **`AliyunBSSReadOnlyAccess`**，切勿使用主账号 AK/SK |
| **Kimi (Moonshot)** | 填入 `Moonshot API Key` | 仅调用官方 `/v1/users/me/balance` 只读余额接口 |

### 凭据存储与安全机制

- **严格本地隔离**：通过面板保存的密钥仅写入你本机 `<DSH_HOME>/dsh-obsidian-prism/credentials.json`（权限 `0o600`），**绝不写入插件代码目录**；
- **零明文回传**：`/dsh-obsidian-prism/credentials` 接口受宿主同源回环鉴权保护，前端仅获取配置状态与脱敏掩码（如 `LTAI****xxxx`），永远不向页面回传明文密钥；
- **兼容已有配置**：解析顺序为 `面板本地配置` → `DeepSeek Harness 宿主凭据库 / 环境变量`（`ALIYUN_BILLING_AK`、`ALIYUN_BILLING_SK`、`MOONSHOTAI_CN_API_KEY`、`DEEPSEEK_API_KEY`）；不需要的渠道可直接在控制中心一键关闭，浮层会自动隐藏已关闭项。

---

## 快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `Alt + Shift + P` | 打开 / 关闭右侧 Prism Dock 控制中心 |
| `Alt + M` | 打开 / 关闭星场滑块模型下拉菜单 |
| `Esc` | 关闭当前展开的控制中心、浮层或取消模型聚焦 |

---

## 架构与开发

本项目采用 **零外部依赖** 的双端插件结构：

```text
dsh-obsidian-prism/
├── lib/
│   ├── host/                  # Node ESM 宿主后端（受鉴权路由、ACS3 签名、增量统计、本地凭据存储）
│   ├── client/                # 客户端模块化源码（样式令牌、仪表盘、物理试管、小鲸鱼、追光与极光）
│   │   ├── styles/            # L1 令牌层 + L2 宿主 --dsw-* 变量映射层 + 模块样式
│   │   └── dsh.js             # 构建后的单一浏览器插件产物
│   └── assets/                # 内置静态资源
├── scripts/
│   ├── build.mjs              # 零依赖前端打包脚本
│   └── install.mjs            # 一键安装 / 卸载脚本
├── test/                      # Node 原生测试套件（node --test）
├── cordis.patch.yml           # Cordis 补丁声明
└── package.json
```

本地开发与验证：

```bash
# 重新打包前端单文件产物 lib/client/dsh.js
npm run build

# 运行全量单元测试
npm test
```

> 修改仅涉及 `lib/client/*` 时，重新执行 `npm run build` 后在 DeepSeek Harness 中按 `Ctrl+R` 即可热刷新；若修改了 `lib/host/*`，需彻底退出并重启 DeepSeek Harness。

---

## License

基于 [MIT License](./LICENSE) 开源。
