<div align="center">

<img src="./src/assets/img/icon-128.png" alt="iCloud Hide My Email" width="88" height="88" />

# iCloud Hide My Email

**Bring Apple Safari's native Hide My Email experience to Chrome, Edge, Brave, and Firefox**

[![Tests](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/tests.yaml/badge.svg)](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/tests.yaml)
[![Build](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/build-zips.yaml/badge.svg)](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/build-zips.yaml)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-2563eb?style=flat)
![Languages](https://img.shields.io/badge/i18n-8%20Languages-10b981?style=flat)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)

[简体中文](./README.md) | **English**

</div>

---

## 📖 Overview

[Hide My Email](https://support.apple.com/en-us/102547) is a privacy service included with iCloud+, natively integrated only into Safari.

This browser extension brings a native-like Hide My Email workflow to Chromium-based browsers and Firefox, letting you **generate, autofill, search, edit, and manage** private relay email addresses anywhere on the web.

---

## ✨ Highlights

- 🚀 **Automatic Session Pickup** — Reuses your existing browser iCloud session seamlessly and supports both global (`icloud.com`) and China mainland (`icloud.com.cn`) endpoints.
- ⚡ **Effortless Autofill** — Shows an inline button when focusing email inputs and adds a right-click context menu for any text field; uses native input value setters for full React/Vue compatibility.
- 🗂️ **Complete Address Management** — Search saved addresses, copy or autofill with visual feedback, **edit labels and notes**, deactivate/reactivate, permanently delete with confirmation, and switch your forwarding email in Options.
- 🌍 **8 Built-in Languages** — Full localization across the popup, setup guide, options page, context menu, notifications, and page tooltips, with automatic browser locale detection and live cross-tab sync.
- 🔒 **Zero Password Access** — No third-party backend and no credential collection; every request communicates directly with Apple's official iCloud APIs using your browser cookies.
- 🧩 **Cross-Browser & Manifest V3** — Built with TypeScript, React, and Tailwind CSS with dedicated builds for both Chromium and Firefox.

---

## 🎯 Use Cases

| Scenario                        | Benefit                                                                                                          |
| :------------------------------ | :--------------------------------------------------------------------------------------------------------------- |
| 🛡️ **Stop Spam & Tracking**     | Use a unique private alias for every sign-up or free trial, and deactivate or delete it anytime spam starts.     |
| 🔎 **Identify Data Leaks**      | Tag each alias with a website label and note so you immediately know which service leaked your email.            |
| 💻 **Non-Safari Daily Drivers** | Use iCloud+ Hide My Email effortlessly on Chrome, Edge, Brave, Arc, or Firefox across macOS, Windows, and Linux. |
| 📬 **Quick Forwarding Control** | Change your default forwarding destination directly from the extension's Options page.                           |

---

## 📸 Preview

<div align="center">

|                               Generate & Manage Popup                                |                                  Inline Page Autofill                                  |
| :----------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------: |
| <img src="./src/assets/img/demo-popup.gif" alt="Extension popup demo" width="320" /> | <img src="./src/assets/img/demo-content.gif" alt="Inline autofill demo" width="460" /> |

|                                              Input Focus Button                                               |                                           Context Menu Autofill                                            |
| :-----------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------: |
| <img src="./src/assets/img/readme-button-autofilling.png" alt="Autofill button on input focus" width="360" /> | <img src="./src/assets/img/readme-context-menu-autofilling.png" alt="Context menu autofill" width="360" /> |

</div>

---

## 📦 Installation

### Option 1: Download Prebuilt Package (Recommended)

1. Open [GitHub Actions · build-zips](https://github.com/imNebula/icloud-hide-my-email-browser-extension/actions/workflows/build-zips.yaml) and select the latest successful run.
2. Download and unzip the artifact for your browser:
   - **Chrome / Edge / Brave / Arc**: `icloud-hide-my-email-chromium-*`
   - **Firefox**: `icloud-hide-my-email-firefox-*`
3. Enable Developer Mode on your browser's extensions page and load the unzipped folder.

### Option 2: Build from Source

Requirement: **Node.js >= 18** (20+ recommended)

```bash
# Clone the repository
git clone https://github.com/imNebula/icloud-hide-my-email-browser-extension.git
cd icloud-hide-my-email-browser-extension

# Quick Chrome build script
./build.sh

# Or build manually for Chromium / Firefox
npm ci
npm run build          # Chromium -> build/
npm run build:firefox  # Firefox  -> build/
```

---

## 🚀 Quickstart

1. **Sign in to iCloud**: Open [icloud.com](https://icloud.com) (or [icloud.com.cn](https://icloud.com.cn)) in your browser and complete standard sign-in + two-factor authentication.
2. **Keep Your Session Active**:
   - ✅ Check **"Keep me signed in"** and choose **"Trust This Browser"**.
   - ⚠️ **Avoid signing in with a Passkey**, as Passkey sessions typically do not persist reliably for extension requests.
   - 🦊 If you use Firefox Multi-Account Containers, sign in from a **default (non-container) tab**.
3. **Start Using**: Click the toolbar icon to create/manage addresses, or click any email field on a webpage to autofill instantly.

---

## 🌍 Compatibility & Languages

| Category           | Supported                                                                                                   |
| :----------------- | :---------------------------------------------------------------------------------------------------------- |
| **Browsers**       | Chrome, Microsoft Edge, Brave, Arc, and other Chromium-based browsers; Firefox 113+                         |
| **iCloud Regions** | Global (`icloud.com`) & China mainland (`icloud.com.cn`) auto-detection                                     |
| **Languages (8)**  | 🇺🇸 English (US) · 🇨🇳 简体中文 · 🇹🇼 繁體中文 · 🇯🇵 日本語 · 🇰🇷 한국어 · 🇩🇪 Deutsch · 🇫🇷 Français · 🇪🇸 Español |

---

## 🔒 Privacy & Security

- **How it works**: The extension requests host permissions only for `*.icloud.com` and `*.icloud.com.cn`, reusing your authenticated same-origin browser cookies to talk directly to Apple's iCloud APIs.
- **No credential access**: Your Apple ID and password are entered only on Apple's official sign-in page; the extension never sees them.
- **Advanced Data Protection friendly**: With Advanced Data Protection enabled, `icloud.com` cannot access private data like Photos or Contacts without explicit device authorization.

---

## 🛠️ Development

```bash
npm ci                   # Install dependencies
npm run start            # Start Chromium dev server
npm run start:firefox    # Start Firefox dev server
npm run build            # Build production Chromium bundle
npm run build:firefox    # Build production Firefox bundle
npm run lint             # Run ESLint
npm run typecheck        # Run TypeScript type checker
npm test                 # Run unit tests
npm run prettier:check   # Verify formatting
```

<details>
<summary>🐳 Reference Docker Environment</summary>

```dockerfile
FROM node:25.1.0-alpine3.22

RUN apk add --update --no-cache g++ make python3

ADD . /opt/extension
WORKDIR /opt/extension

ENTRYPOINT ["sh"]
```

</details>

---

## 🙏 Acknowledgements & License

- Originally created by [Dimitrios Dedoussis](https://twitter.com/dedoussis), actively maintained and enhanced in this repository.
- **Disclaimer**: This extension is independently developed and is not endorsed, sponsored, or affiliated with Apple Inc.
- Licensed under the [MIT License](./LICENSE).
