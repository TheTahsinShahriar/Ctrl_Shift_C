<div align="center">

<img src="icon.svg" alt="Ctrl+Shift+C" width="200" height="200">

# Ctrl+Shift+C

**Version 1.0.0**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.google.com/chrome/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green?style=for-the-badge)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg?style=for-the-badge)](LICENSE)

*One shortcut to copy them all — instantly, reliably, and without popups.*

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Full Documentation](README+.md)

</div>

---

## Overview

**Ctrl+Shift+C** is a minimalist, high-efficiency Chrome extension designed for power users who need to grab page addresses without breaking their flow. Built with a "senior developer" mindset, it bypasses traditional extension limitations to provide a professional-grade, system-level feel for a simple task: copying the current URL to your clipboard. No context menus, no toolbar buttons, just pure speed.

---

## ✨ Features

- **Zero-Latency Copying**: Built to behave like a native browser feature. Hit the keys, and the link is in your clipboard instantly.
- **Visual Confirmation**: A subtle green checkmark (`✓`) badge appears on the extension icon to confirm success, disappearing automatically after 800ms.
- **Dual-Layer Strategy**: Uses elite direct script injection for maximum speed, with a robust **Offscreen API** fallback for restricted `chrome://` pages.
- **Minimalist Design**: 100% popup-free. It stays completely out of your way until called.
- **Universal Support**: Works on every site, from standard web pages to restricted browser settings and local development environments.
- **Atomic Execution**: Grabs the URL at the exact millisecond you trigger the shortcut, ensuring accuracy even during rapid tab switching.
- **Zero Overhead**: No background monitoring or resource consumption; the extension only wakes up at the moment of activation.

> [!TIP]
> **Looking for technical details?** Check out the [Technical Deep Dive & FAQ](README+.md) for architecture, offscreen document handling, and design philosophy.

---

## Installation

### Latest Release (Recommended)

For the best experience, we recommend using the **ZIP** file. Most modern Chromium-based browsers (Chrome, Edge, Brave, Opera, etc.) block direct `.crx` installations for security reasons.

[![Download ZIP](https://img.shields.io/badge/Download-ZIP-orange?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TheTahsinShahriar/Ctrl_Shift_C/releases/latest/download/Ctrl_Shift_C.zip)
[![Download CRX](https://img.shields.io/badge/Download-CRX-blue?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/TheTahsinShahriar/Ctrl_Shift_C/releases/latest/download/Ctrl_Shift_C.crx)

1.  **Download & Extract**: Download the `.zip` file from the [Latest Release](https://github.com/TheTahsinShahriar/Ctrl_Shift_C/releases/latest) and extract it to a folder on your computer.
2.  **Open Extensions**: Navigate to `chrome://extensions/` in your browser.
3.  **Enable Developer Mode**: Toggle the **Developer mode** switch on.
4.  **Load Unpacked**: Click the **Load unpacked** button and select the extracted folder.

> [!NOTE]
> **Using the CRX?** If you prefer the `.crx` file, you can try dragging and dropping it into the `chrome://extensions/` page with Developer Mode enabled.

---

### �️ Developer Mode (Manual)

For developers who want the absolute latest code directly from the source:

1.  **Clone or Download** the repository:
    - **Clone** using Git:
      ```bash
      git clone https://github.com/TheTahsinShahriar/Ctrl_Shift_C.git
      ```
    - **Download** the [Source ZIP](https://github.com/TheTahsinShahriar/Ctrl_Shift_C/archive/refs/heads/main.zip) and extract it.
2.  **Load the Extension**:
    - Open `chrome://extensions/` and enable **Developer mode**.
    - Click **Load unpacked** and select the `Ctrl_Shift_C` directory.

---

## Usage

1. **Navigate**: Go to any webpage or browser tab.
2. **Press**: `Ctrl+Shift+C` (Windows/Linux) or `Command+Shift+C` (Mac).
3. **Paste**: Use `Ctrl+V` (or `Cmd+V`) anywhere you need the URL.

> [!TIP]
> **Shortcut conflict?** If `Ctrl+Shift+C` opens your DevTools, you can rebind it (e.g., to `Alt+C`) at `chrome://extensions/shortcuts`.

---

## License

This project is licensed under the GNU GPLv3 License - see the [LICENSE](LICENSE) file for details.

---

## Author

**Tahsin Shahriar**

---

<div align="center">

### ⭐ Optimized for speed. Built for flow.

**Made with ⚡ and ❤️ by a developer who valued every millisecond.**

</div>
