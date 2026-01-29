// Minimalist High-Efficiency URL Copy
chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "copy-url") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) return;

  const url = tab.url;

  // Layer 1: Direct Injection
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (text) => {
        try {
          const el = document.createElement('textarea');
          el.value = text;
          el.style.position = 'fixed';
          el.style.opacity = '0';
          document.body.appendChild(el);
          el.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(el);
          return ok;
        } catch (e) { return false; }
      },
      args: [url]
    });
  } catch {
    // Layer 2: Offscreen Fallback (for chrome:// settings etc)
    await copyViaOffscreen(url);
  }
});

async function copyViaOffscreen(text) {
  if (!(await chrome.offscreen.hasDocument())) {
    await chrome.offscreen.createDocument({
      url: 'offscreen.html',
      reasons: ['CLIPBOARD'],
      justification: 'Clipboard sync'
    });
  }
  chrome.runtime.sendMessage({ target: 'offscreen', type: 'copy', data: text });
}
