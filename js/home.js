document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, initChrome, notificationItems, formatDate} = window.DiplomaLearn;
    initChrome('home');

    const list = document.getElementById('home-notifications-list');
    const status = document.getElementById('home-notifications-status');

    function render(items) {
        if (!list) return;
        if (!items.length) {
            list.innerHTML = '<div class="home-notifications-empty"><i class="fa-regular fa-bell-slash"></i><span>No official notifications are available right now.</span></div>';
            return;
        }
        list.innerHTML = items.slice(0, 5).map(item => `
            <a class="home-notification-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                <span class="home-notification-date">${escapeHtml(formatDate(item.date))}</span>
                <strong>${escapeHtml(item.title)}</strong>
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
        `).join('');
        if (status && !status.classList.contains('is-error')) {
            status.textContent = `Showing ${Math.min(items.length, 5)} latest official updates.`;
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
            if (!items.length) throw new Error('The official feed returned no valid circulars.');
            try { localStorage.setItem('paperdesk-notifications', JSON.stringify(items)); } catch {}
            render(items);
        })
        .catch(error => {
            if (cached.length) {
                if (status) {
                    status.className = 'home-notifications-status is-error';
                    status.textContent = 'Refresh failed — showing saved updates.';
                }
            } else {
                if (status) {
                    status.className = 'home-notifications-status is-error';
                    status.textContent = error.message;
                }
                render([]);
            }
        });
});
