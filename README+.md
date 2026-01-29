<div align="center">
<p align="center">
  <img src="icon.svg" width="200" height="200" alt="Ctrl+Shift+C" />
</p>

# Ctrl+Shift+C - Technical Documentation & FAQ

[← Back to Main README](README.md)

</div>

---

## 🚀 Advanced Usage

### Customizing the Shortcut

Chrome allows you to customize any extension shortcut, including this one:

1. Navigate to `chrome://extensions/shortcuts`.
2. Locate **Ctrl+Shift+C**.
3. Under **Copy current page URL**, click the edit icon.
4. Press your desired key combination (e.g., `Alt+C` or `Ctrl+U`).
5. Set the scope to **Global** if you want it to work while Chrome isn't the focused window (optional).

### 🛠️ Conflict Resolution
By default, `Ctrl+Shift+C` is often mapped to Chrome's **Inspect Element** feature. If you find that the extension isn't triggering, we recommend changing the shortcut to `Alt+C` via the steps above.

---

## 🔧 Technical Deep Dive

### Architecture: The "Nuclear" Dual-Layer Strategy

As of Manifest V3, service workers (background scripts) have no direct access to the system clipboard. To solve this "at any cost," the extension employs two parallel systems:

```mermaid
graph TD
    A[Keyboard Trigger] --> B{Service Worker}
    B --> C[Layer 1: Script Injection]
    C -->|Success| D[System Clipboard]
    C -->|Blocked by CSP/System| E[Layer 2: Offscreen API]
    E --> F[Offscreen Document]
    F --> D
    D --> G[(Success Badge)]
```

#### **Layer 1: Script Injection**
The service worker uses the `scripting` API to inject a temporary `textarea` into the DOM of the active page. This allows the extension to bypass background limitations and use the page's own context to execute a copy command.

#### **Layer 2: Offscreen Document (Fallback)**
On restricted pages (like `chrome://settings`, the Extension gallery, or a blank tab) where scripts cannot be injected, the Service Worker automatically spins up an **Offscreen Document**. This hidden document has full DOM access, which satisfies the browser's security requirement for clipboard writes.

### Key Technologies

#### **Manifest V3**
Strict adherence to the latest extension security standards, using a non-persistent Service Worker that wakes up only when the shortcut is called.

#### **High-Efficiency Badge Logic**
The badge feedback (`✓`) is tab-specific and clears itself dynamically. This ensures you always know which URL was captured if you are rapidly switching tabs.

#### **SVG-Native Assets**
Uses `icon.svg` throughout for crisp, resolution-independent rendering on any display density, from standard monitors to 4K+ Retina screens.

---

## ❓ FAQ

### **Q: Why is there no popup menu?**
**A:** True efficiency doesn't need a menu. This extension is designed to be invisible. If the green checkmark appears, the link is in your clipboard. Simple!

### **Q: Does it work on chrome:// pages?**
**A:** Yes. Unlike many simple extensions, our **Offscreen API** fallback handles restricted pages where normal scripts are blocked by the browser's safety policies.

### **Q: Why the change to Ctrl+Shift+C?**
**A:** It’s a standard shortcut for many productivity tools. If it conflicts with your DevTools, see the [Customizing the Shortcut](#-advanced-usage) section above.

### **Q: Does this track my browsing history?**
**A:** Absolutely not. The extension only reads the URL of the single tab you are on the moment you hit the shortcut. It stores nothing and sends nothing over the network.

---

## 🤝 Contributing

**This is a personal project, but suggestions and feedback are welcome!**

The project is kept intentionally lean. If you have code improvements that maintain this minimalist philosophy, please reach out.

---

[← Back to Main README](README.md)
