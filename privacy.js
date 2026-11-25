// Hisaab privacy toggle: masks rupee amounts (portfolio value, holding values)
// while percentage returns stay visible. Shared by index.html and demo.html.
(function () {
    const STORAGE_KEY = 'hisaab-hide-amounts';
    const MASK = '₹ ••••••';
    const root = document.documentElement;
    const listeners = [];

    // Hidden by default since the site is public; each browser remembers its own choice
    let hidden = true;
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved !== null) hidden = saved === '1';
    } catch (e) {}
    root.classList.toggle('amounts-hidden', hidden);

    const ICON_EYE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    const ICON_EYE_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c6.5 0 10 8 10 8a17.6 17.6 0 0 1-2.2 3.2"/><path d="M6.6 6.6A17.4 17.4 0 0 0 2 12s3.5 8 10 8a10.6 10.6 0 0 0 5.4-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';

    function syncButtons() {
        document.querySelectorAll('.privacy-toggle').forEach(btn => {
            btn.innerHTML = hidden ? `${ICON_EYE} Show amounts` : `${ICON_EYE_OFF} Hide amounts`;
        });
    }

    window.hisaabPrivacy = {
        MASK,
        isHidden: () => hidden,
        amount: text => (hidden ? MASK : text),
        onChange: fn => listeners.push(fn),
        set(value) {
            hidden = value;
            root.classList.toggle('amounts-hidden', hidden);
            try { localStorage.setItem(STORAGE_KEY, hidden ? '1' : '0'); } catch (e) {}
            syncButtons();
            listeners.forEach(fn => fn(hidden));
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        syncButtons();
        document.querySelectorAll('.privacy-toggle').forEach(btn => {
            btn.addEventListener('click', () => window.hisaabPrivacy.set(!hidden));
        });
    });
})();
