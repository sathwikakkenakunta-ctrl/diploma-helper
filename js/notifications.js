document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, initChrome, notificationItems, formatDate} = window.DiplomaLearn;
    initChrome('notifications');

    const list = document.getElementById('notifications-list');
    const status = document.getElementById('notifications-status');
    const refreshBtn = document.getElementById('notifications-refresh');
    let itemsCache = [];

    function setStatus(message, isError = false) {
        if (!status) return;
        status.className = `notifications-status${isError ? ' is-error' : ''}`;
        status.textContent = message;
    }

    function render(items) {
        if (!list) return;
        if (!items.length) {
            list.innerHTML = '<div class="empty-state"><i class="fa-regular fa-bell-slash"></i><h2>No notifications available</h2><p>The official SBTET feed did not return any circulars.</p></div>';
            return;
        }
        list.innerHTML = items.map(item => `
            <article class="notification-item">
                <div class="notification-item-icon"><i class="fa-regular fa-file-lines"></i></div>
                <div>
                    <div class="notification-item-meta">
                        <span>${escapeHtml(formatDate(item.date))}</span>
                        ${item.type ? `<span>${escapeHtml(item.type)}</span>` : ''}
                    </div>
                    <h3>${escapeHtml(item.title)}</h3>
                </div>
                <a class="document-action" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open notice <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </article>
        `).join('');
    }

    function refresh() {
        if (!itemsCache.length) {
            list.innerHTML = '<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading official notifications…</p></div>';
        }
        setStatus('Refreshing the official SBTET feed…');
        fetch('./data/notifications.json', {cache: 'no-store'})
            .then(r => {
                if (!r.ok) throw new Error(`Feed unavailable (HTTP ${r.status}).`);
                return r.json();
            })
            .then(payload => {
                const items = notificationItems(payload);
                if (!items.length) throw new Error('The official feed returned no valid circulars.');
                itemsCache = items;
                try { localStorage.setItem('paperdesk-notifications', JSON.stringify(items)); } catch {}
                render(items);
                setStatus(`Updated ${new Date().toLocaleTimeString('en-IN', {hour: '2-digit', minute: '2-digit'})} · ${items.length} circulars.`);
            })
            .catch(error => {
                render(itemsCache);
                setStatus(itemsCache.length ? 'Refresh failed — showing saved notifications.' : error.message, true);
            });
    }

    try {
        itemsCache = notificationItems(JSON.parse(localStorage.getItem('paperdesk-notifications') || '[]'));
        if (itemsCache.length) render(itemsCache);
    } catch {}

    refresh();
    refreshBtn?.addEventListener('click', refresh);
});
