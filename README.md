<div align="center">

<img src="./src/assets/img/icon-128.png" alt="iCloud Hide My Email" width="88" height="88" />

# iCloud Hide My Email

**将 Apple Safari 原生的「隐藏我的邮件」体验带到 Chrome、Edge、Brave 与 Firefox**

[![Tests](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/tests.yaml/badge.svg)](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/tests.yaml)
[![Build](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/build-zips.yaml/badge.svg)](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/build-zips.yaml)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-2563eb?style=flat)
![Languages](https://img.shields.io/badge/i18n-8%20Languages-10b981?style=flat)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)

**简体中文** | [English](./README_EN.md)

</div>

---

## 📖 简介

[隐藏我的邮件（Hide My Email）](https://support.apple.com/zh-cn/102547) 是 Apple iCloud+ 提供的隐私邮箱服务，但官方原生自动填充仅限 Safari 浏览器。

本扩展将接近原生的 Hide My Email 体验引入主流第三方浏览器，让你在任意网站注册时都能**一键生成、填充、检索与管理**专属匿名邮箱，远离垃圾邮件与数据追踪。

---

## ✨ 核心特性与优势

- 🚀 **即开即用，自动识别登录态** — 直接复用浏览器已登录的 iCloud 会话，同时兼容国际版 `icloud.com` 与国区 `icloud.com.cn`，无需重复退出重登。
- ⚡ **无感自动填充** — 聚焦网页邮箱输入框即出现填充图标，也支持任意文本框右键菜单一键生成并复制；采用原生 Input Setter，完美兼容 React / Vue 等现代单页表单。
- 🗂️ **完整生命周期管理** — 在弹窗内即可搜索过滤、一键复制/填充、**编辑标签与备注**、停用/重新启用、二次确认彻底删除，并支持在设置页切换转发目标邮箱。
- 🌍 **内置 8 种常用语言** — 完整覆盖弹窗、引导页、设置页、右键菜单与系统通知，自动匹配浏览器语言并支持跨页面实时同步切换。
- 🔒 **零密码接触，纯本地运行** — 不采集任何账号密码、不经过任何第三方服务器，所有请求仅直连 Apple 官方 iCloud 接口，源码完全公开可审计。
- 🧩 **跨浏览器 & Manifest V3** — 基于 TypeScript + React + Tailwind CSS 构建，同时提供 Chromium 系与 Firefox 构建产物。

---

## 🎯 典型用途

| 场景                            | 解决什么问题                                                                                      |
| :------------------------------ | :------------------------------------------------------------------------------------------------ |
| 🛡️ **防垃圾邮件与营销骚扰**     | 注册一次性网站、领资料、试用服务时使用独立匿名邮箱，收到垃圾邮件随时一键停用或删除。              |
| 🔎 **追踪数据泄露来源**         | 为每个网站保存专属标签与备注，一旦某地址收到异常邮件，立刻锁定泄露渠道。                          |
| 💻 **非 Safari 主力浏览器用户** | 在 Windows / Linux / macOS 上使用 Chrome、Edge、Brave 或 Firefox，依然完整享受 iCloud+ 隐私服务。 |
| 📬 **多邮箱统一转发管理**       | 在扩展设置页随时切换默认转发邮箱，无需反复打开网页版 iCloud 设置。                                |

---

## 📸 界面预览

<div align="center">

|                                弹窗生成与管理                                |                                 网页输入框自动填充                                 |
| :--------------------------------------------------------------------------: | :--------------------------------------------------------------------------------: |
| <img src="./src/assets/img/demo-popup.gif" alt="弹窗界面演示" width="320" /> | <img src="./src/assets/img/demo-content.gif" alt="网页自动填充演示" width="460" /> |

|                                        输入框聚焦按钮                                         |                                         右键菜单快捷填充                                          |
| :-------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------: |
| <img src="./src/assets/img/readme-button-autofilling.png" alt="输入框填充按钮" width="360" /> | <img src="./src/assets/img/readme-context-menu-autofilling.png" alt="右键菜单填充" width="360" /> |

</div>

---

## 📦 安装方式

### 方式一：下载预构建包（推荐）

1. 前往 [GitHub Actions · build-zips](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/build-zips.yaml) 选择最新一次成功构建。
2. 根据浏览器下载对应的 Artifact 压缩包并解压：
   - **Chrome / Edge / Brave / Arc**：下载 `icloud-hide-my-email-chromium-*`
   - **Firefox**：下载 `icloud-hide-my-email-firefox-*`
3. 在浏览器扩展管理页开启「开发者模式」，点击「加载已解压的扩展程序」选择解压目录即可。

### 方式二：本地源码构建

环境要求：**Node.js >= 18**（推荐 20+）

```bash
# 克隆仓库
git clone https://github.com/imNebula/icloud-hide-my-email-browser-extension.git
cd icloud-hide-my-email-browser-extension

# 方式 A：使用一键脚本构建 Chrome 版本
./build.sh

# 方式 B：手动构建 Chromium 或 Firefox 版本
npm ci
npm run build          # Chromium -> 输出至 build/
npm run build:firefox  # Firefox  -> 输出至 build/
```

---

## 🚀 快速开始

1. **登录 iCloud**：在当前浏览器打开 [icloud.com](https://icloud.com)（或国区 [icloud.com.cn](https://icloud.com.cn)），完成账号密码与双重认证登录。
2. **保持会话稳定**：
   - ✅ 建议勾选 **「保持登录状态」** 并选择 **「信任此浏览器」**。
   - ⚠️ **请勿使用 Passkey 登录**，否则登录态通常无法持久，可能导致扩展频繁掉线。
   - 🦊 使用 Firefox Multi-Account Containers 时，请在**非容器默认标签页**中登录 iCloud。
3. **开始使用**：点击浏览器工具栏扩展图标生成/管理地址，或直接点击任意网页的邮箱输入框一键自动填充。

---

## 🌍 兼容性与多语言

| 维度                 | 支持范围                                                                                                    |
| :------------------- | :---------------------------------------------------------------------------------------------------------- |
| **浏览器**           | Chrome、Microsoft Edge、Brave、Arc 等 Chromium 系浏览器；Firefox 113+                                       |
| **iCloud 区域**      | 国际区（`icloud.com`）& 中国大陆区（`icloud.com.cn`）自动探测                                               |
| **界面语言（8 种）** | 🇺🇸 English (US) · 🇨🇳 简体中文 · 🇹🇼 繁體中文 · 🇯🇵 日本語 · 🇰🇷 한국어 · 🇩🇪 Deutsch · 🇫🇷 Français · 🇪🇸 Español |

---

## 🔒 隐私与安全

- **工作原理**：扩展仅对 `*.icloud.com` 与 `*.icloud.com.cn` 申请 Host Permissions，直接复用浏览器中已登录的同源 Cookie 与 Apple 官方 API 通信。
- **零密码访问**：你的 Apple ID 账号和密码仅在 Apple 官方登录页输入，扩展在任何时候都无法读取。
- **高级数据保护友好**：即使开启了 iCloud 高级数据保护，未获设备授权时 `icloud.com` 也无法访问相册、通讯录等私密数据，可安心使用。

---

## 🛠️ 开发与测试

```bash
npm ci                   # 安装依赖
npm run start            # 启动 Chromium 开发模式（热更新）
npm run start:firefox    # 启动 Firefox 开发模式
npm run build            # 构建 Chromium 生产包
npm run build:firefox    # 构建 Firefox 生产包
npm run lint             # ESLint 检查
npm run typecheck        # TypeScript 类型检查
npm test                 # 运行单元测试
npm run prettier:check   # 代码格式校验
```

<details>
<summary>🐳 参考 Docker 构建环境</summary>

```dockerfile
FROM node:25.1.0-alpine3.22

RUN apk add --update --no-cache g++ make python3

ADD . /opt/extension
WORKDIR /opt/extension

ENTRYPOINT ["sh"]
```

</details>

---

## 🙏 致谢与声明

- 本项目基于 [Dimitrios Dedoussis](https://twitter.com/dedoussis) 开发的原始开源项目进行持续维护与功能增强。
- **免责声明**：本扩展由第三方独立开发与维护，与 Apple Inc. 没有任何隶属、赞助或官方授权关系。
- 基于 [MIT License](./LICENSE) 开源。
