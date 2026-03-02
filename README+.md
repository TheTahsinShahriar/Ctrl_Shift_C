<div align="center">

<img src="icon.svg" alt="Ctrl+Shift+C" width="200" height="200">

# Ctrl+Shift+C — Technical Documentation

[← Back to Main README](README.md)

</div>

---

## Technical Deep Dive

### Architecture: The "Nuclear" Dual-Layer Strategy

As of Manifest V3, service workers (background scripts) have no direct access to the system clipboard. To solve this "at any cost" while maintaining maximum reliability, the extension employs two parallel execution layers:

![Architecture Diagram](architecture.svg)

#### **Layer 1: Script Injection (Primary)**
The service worker uses the `scripting` API to dynamically inject a temporary `textarea` into the DOM of the active page. This allows the extension to bypass background limitations and use the page's own context to execute a native `copy` command. This is the fastest method and is preferred for 99% of web pages.

#### **Layer 2: Offscreen Document (Fallback)**
On restricted pages (like `chrome://settings`, the Chrome Web Store, or a blank tab) where external scripts are blocked by the browser's security policies, the Service Worker automatically initiates an **Offscreen Document**. This hidden document has a full DOM context, satisfying the browser's requirement for user-initiated clipboard writes.

### Key Technologies

#### **Manifest V3 Runtime**
Strict adherence to the latest extension security standards. The extension utilizes a non-persistent Service Worker that wakes up only when the shortcut is triggered, ensuring zero impact on browser performance or battery life.

#### **SVG-Native Rendering**
Uses `icon.svg` for crisp, resolution-independent rendering on any display density, from standard monitors to 4K+ Retina screens.

#### **Visual State Feedback**
The extension interacts with the `action` API to update the extension's badge text and color in real-time, providing immediate visual confirmation (`✓`) without requiring a popup or notification.

---

## 🚀 Advanced Usage

### Customizing the Shortcut

1. Navigate to `chrome://extensions/shortcuts`.
2. Locate **Ctrl+Shift+C**.
3. Under **Copy current page URL**, click the edit icon.
4. Press your desired key combination (e.g., `Alt+C` or `Ctrl+U`).
5. Set the scope to **Global** if you want the shortcut to work even when Chrome isn't the focused window.

### 🛠️ Conflict Resolution

By default, `Ctrl+Shift+C` is often mapped to Chrome's **Inspect Element** feature. If the extension doesn't trigger, change the shortcut to `Ctrl+Shift+C` or whatever you want via the steps above.

---

## ❓ FAQ

### **Q: Why is there no popup menu?**
**A:** True efficiency is invisible. This extension is designed for users who want to perform a task without unnecessary UI friction. Hit the keys, and the job is done.

### **Q: Does it work on chrome:// pages?**
**A:** Yes. Unlike simpler extensions, our **Offscreen API** fallback handles restricted pages where normal content scripts are blocked.

### **Q: Does this track my browsing history?**
**A:** Absolutely not. The extension only reads the URL of the active tab at the exact moment you trigger the shortcut. No data is stored, and no network requests are ever made.

---

## Project Structure

```
Ctrl_Shift_C/
├── architecture.svg    # System design & flow diagram
├── background.js       # Service Worker (Coordinator & Fallback Logic)
├── icon.png            # Raster icon (Legacy fallback)
├── icon.svg            # Native vector icon (Main asset)
├── manifest.json       # Manifest V3 configuration
├── offscreen.html      # Fallback DOM context for restricted pages
├── offscreen.js        # Fallback clipboard execution logic
├── README.md           # Main documentation
└── README+.md          # Technical Deep Dive
```

---

[← Back to Main README](README.md)
