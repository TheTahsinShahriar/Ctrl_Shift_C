chrome.runtime.onMessage.addListener((m) => {
    if (m.target === 'offscreen' && m.type === 'copy') {
        const el = document.createElement('textarea');
        el.value = m.data;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
    }
});
