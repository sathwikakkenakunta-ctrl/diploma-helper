document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, initChrome, notificationItems, formatDate} = window.DiplomaLearn;
    initChrome('home');

    const wrapper = document.getElementById('home-notifications-dropdown');
    const toggle = document.getElementById('notif-dropdown-toggle');
    const panel = document.getElementById('notif-dropdown-panel');
    const badge = document.getElementById('notif-count-badge');
    const list = document.getElementById('home-notifications-list');
    const status = document.getElementById('home-notifications-status');

    if (toggle && panel && wrapper) {
        toggle.addEventListener('click', () => {
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            const next = !isOpen;
            toggle.setAttribute('aria-expanded', String(next));
            panel.hidden = !next;
            wrapper.classList.toggle('is-open', next);
        });
    }

    function render(items) {
        if (!list) return;
        const top = items.slice(0, 5);
        if (badge) {
            badge.textContent = String(top.length);
            badge.hidden = !top.length;
        }
        if (!top.length) {
            list.innerHTML = '<div class="home-notifications-empty"><i class="fa-regular fa-bell-slash"></i><span>No official notifications are available right now.</span></div>';
            if (status && !status.classList.contains('is-error')) status.textContent = 'No updates right now';
            return;
        }
        list.innerHTML = top.map(item => `
            <a class="home-notification-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                <span class="home-notification-date">${escapeHtml(formatDate(item.date))}</span>
                <strong>${escapeHtml(item.title)}</strong>
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
        `).join('');
        if (status && !status.classList.contains('is-error')) {
            status.textContent = `${top.length} latest official SBTET updates · Tap to ${wrapper?.classList.contains('is-open') ? 'hide' : 'view'}`;
        }
    }

    let cached = [];
    try {
        cached = notificationItems(JSON.parse(localStorage.getItem('paperdesk-notifications') || '[]'));
        if (cached.length) render(cached);
    } catch {}

    fetch('./data/notifications.json', {cache: 'no-store'})
        .then(r => {
            if (!r.ok) throw new Error(`Feed unavailable (HTTP ${r.status}).`);
            return r.json();
        })
        .then(payload => {
            const items = notificationItems(payload);
            if (!items.length) throw new Error('No valid circulars returned.');
            try { localStorage.setItem('paperdesk-notifications', JSON.stringify(items)); } catch {}
            render(items);
        })
        .catch(error => {
            if (cached.length) {
                if (status) {
                    status.className = 'is-error';
                    status.textContent = 'Refresh failed — showing saved updates';
                }
            } else {
                if (status) {
                    status.className = 'is-error';
                    status.textContent = error.message;
                }
                render([]);
            }
        });
});
