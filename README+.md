<div align="center">

<img src="icon.svg" alt="Ctrl+Shift+C icon" width="96">

# Ctrl+Shift+C: technical notes

[← Back to the README](README.md)

</div>

## How it copies

A Manifest V3 service worker can't use the clipboard, so the extension copies from a page. It has two ways to do that.

![Diagram: the shortcut starts background.js, which copies through the page or through an offscreen document](architecture.svg)

1. **In the page.** `background.js` adds a hidden text box to the current page, copies the address from it and removes it.
2. **In an offscreen document.** Chrome blocks scripts on its own pages, such as `chrome://settings`, and in the Chrome Web Store. There, the copy runs in a hidden page of the extension, `offscreen.html`.

The service worker only starts when you press the shortcut.

## Change the shortcut

1. Open `chrome://extensions/shortcuts`.
2. Find **Ctrl+Shift+C** and select the edit icon next to **Copy current page URL**.
3. Press the keys you want, for example Alt+C.

Set the scope to **Global** to use the shortcut while another app is in front.

## Permissions

| Permission | Why |
| --- | --- |
| `tabs` | To read the address of the current tab |
| `scripting` and access to all sites | To copy from inside the page |
| `offscreen` | To copy on pages that block scripts |
| `clipboardWrite` | To write to the clipboard |

## Files

| File | Job |
| --- | --- |
| `manifest.json` | Name, permissions and the default shortcut |
| `background.js` | Listens for the shortcut and picks how to copy |
| `offscreen.html`, `offscreen.js` | The hidden page used as the second way |
| `architecture.svg` | The diagram above |
| `icon.png`, `icon.svg` | The extension's icon, and the version used in these docs |
