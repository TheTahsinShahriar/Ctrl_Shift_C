<div align="center">
<p align="center">
  <img src="icon.svg" width="200" height="200" alt="Ctrl+Shift+C" />
</p>

# Ctrl+Shift+C

**Version 1.0.0**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.google.com/chrome/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green?style=for-the-badge)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License](https://img.shields.io/badge/License-Personal-orange?style=for-the-badge)](#contributing)

*One shortcut to copy them all — instantly, reliably, and without popups.*

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Full Documentation](README+.md)

</div>

---

## Overview

**Ctrl+Shift+C** is a minimalist, high-efficiency Chrome extension designed for power users who need to grab page addresses without breaking their flow. Built with a "senior developer" mindset, it bypasses traditional extension limitations to provide a professional-grade, system-level feel for a simple task: copying the current URL to your clipboard.

---

## ✨ What Can It Do?

This isn't just a button-clicker. It's a precision tool designed for reliability:

### **Zero-latency Copying**
- **Instant Response**: Built to behave like a native browser feature. hit the keys, link's ready.
- **Visual Confirmation**: A subtle green checkmark badge appears on the extension icon to confirm success, disappearing after 800ms.

### **Pro-Grade Reliability**
- **Dual-Layer Strategy**: Uses direct script injection into the page for elite speed, with a robust Offscreen API fallback for restricted `chrome://` pages.
- **Atomic Execution**: Grabs the URL at the exact millisecond you trigger the shortcut, ensuring accuracy even across fast tab switches.

---

## 🚀 Features

### Core Capabilities

| Feature | Description |
|---------|-------------|
| **Global Shortcut** | Default `Ctrl+Shift+C` (customizable) for instant utility. |
| **Dual-Layer Logic** | In-page injection + Offscreen Document fallback. |
| **Minimalist Design** | 100% popup-free. It stays out of your way until called. |
| **All-URL Support** | Works on every site, from Google to your local dev environment. |
| **Efficiency First** | Zero background monitoring overhead; only runs when triggered. |

For a technical deep dive into the architecture, see [README+.md](README+.md#-technical-deep-dive).

---

## 📦 Installation

### From Source (Developer Mode)

1. **Clone or Download** this repository.
2. **Open Chrome Extensions**:
   - Navigate to `chrome://extensions/`
   - Enable **Developer mode** (top-right toggle).
3. **Load the Extension**:
   - Click **Load unpacked**.
   - Select the `Ctrl+Shift+C` directory.

---

## Usage

### Quick Start

1. **Navigate** to any webpage.
2. **Press** `Ctrl+Shift+C` (Windows/Linux) or `Command+Shift+C` (Mac).
3. **Watch** for the green `✓` on the extension icon.
4. **Paste** anywhere with `Ctrl+V`.

> [!TIP]
> **Shortcut conflict?** If `Ctrl+Shift+C` opens your DevTools, you can rebind it to anything (like `Alt+C`) at `chrome://extensions/shortcuts`. See the [README+.md](README+.md#-advanced-usage) for setup tips.

---

## 📄 License

This is a **personal project** by **Tahsin Shahriar**. The code is provided for personal efficiency and educational purposes.

---

## 🤝 Contributing

**This is a personal project, but suggestions and feedback are welcome!**

If you have ideas for even more efficient copy-logic or find a bug, feel free to open an issue.

---

## Author

**Tahsin Shahriar**

---

<div align="center">

### ⭐ Optimized for speed. Built for flow.

**Made with ⚡ and ❤️ by a developer who valued every millisecond.**

</div>
