document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, initChrome, notificationItems, formatDate} = window.DiplomaLearn;
    initChrome('notifications');

    const PAGE_SIZE = 25;
    const list = document.getElementById('notifications-list');
    const status = document.getElementById('notifications-status');
    const refreshBtn = document.getElementById('notifications-refresh');
    let itemsCache = [];
    let visibleCount = PAGE_SIZE;

    function setStatus(message, isError = false) {
        if (!status) return;
        status.className = `notifications-status${isError ? ' is-error' : ''}`;
        status.textContent = message;
    }

    function itemMarkup(item) {
        return `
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
        `;
    }

    function render(items, resetCount = false) {
        if (!list) return;
        if (resetCount) visibleCount = PAGE_SIZE;
        if (!items.length) {
            list.innerHTML = '<div class="empty-state"><i class="fa-regular fa-bell-slash"></i><h2>No notifications available</h2><p>The official SBTET feed did not return any circulars.</p></div>';
            return;
        }
        const slice = items.slice(0, visibleCount);
        const remaining = items.length - slice.length;
        const loadMoreHtml = remaining > 0
            ? `<button class="notifications-load-more" id="notifications-load-more" type="button">Load more (${Math.min(PAGE_SIZE, remaining)} of ${remaining} remaining)</button>`
            : '';
        list.innerHTML = slice.map(itemMarkup).join('') + loadMoreHtml;

        const loadMoreBtn = document.getElementById('notifications-load-more');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                const start = visibleCount;
                visibleCount += PAGE_SIZE;
                const nextSlice = itemsCache.slice(start, visibleCount);
                loadMoreBtn.insertAdjacentHTML('beforebegin', nextSlice.map(itemMarkup).join(''));
                const left = itemsCache.length - Math.min(visibleCount, itemsCache.length);
                if (left > 0) {
                    loadMoreBtn.textContent = `Load more (${Math.min(PAGE_SIZE, left)} of ${left} remaining)`;
                } else {
                    loadMoreBtn.remove();
                }
            });
        }
    }

    function cacheSignature(items) {
        if (!items.length) return '0';
        const first = items[0];
        return `${items.length}|${first.id}|${first.timestamp}|${first.title}`;
    }

    function refresh() {
        if (!itemsCache.length) {
            list.innerHTML = '<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading official notifications…</p></div>';
        }
        setStatus('Refreshing the official SBTET feed…');
        const prevSig = cacheSignature(itemsCache);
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
                if (cacheSignature(items) !== prevSig || !list.querySelector('.notification-item')) {
                    render(items, true);
                }
                setStatus(`Updated ${new Date().toLocaleTimeString('en-IN', {hour: '2-digit', minute: '2-digit'})} · ${items.length} circulars.`);
            })
            .catch(error => {
                if (!list.querySelector('.notification-item')) render(itemsCache, true);
                setStatus(itemsCache.length ? 'Refresh failed — showing saved notifications.' : error.message, true);
            });
    }

    try {
        itemsCache = notificationItems(JSON.parse(localStorage.getItem('paperdesk-notifications') || '[]'));
        if (itemsCache.length) render(itemsCache, true);
    } catch {}

    refresh();
    refreshBtn?.addEventListener('click', refresh);
});
