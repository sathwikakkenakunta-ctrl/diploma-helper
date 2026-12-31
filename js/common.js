window.DiplomaLearn = (() => {
    const NAV_PAGES = [
        {id: 'home', label: 'Home', href: 'index.html', icon: 'fa-solid fa-house'},
        {id: 'papers', label: 'Papers', href: 'papers.html', icon: 'fa-regular fa-file-lines'},
        {id: 'timetables', label: 'Timetables', href: 'timetables.html', icon: 'fa-solid fa-calendar-days'},
        {id: 'curriculum', label: 'Curriculum', href: 'curriculum.html', icon: 'fa-solid fa-compass-drafting'},
        {id: 'notifications', label: 'Notices', href: 'notifications.html', icon: 'fa-regular fa-bell'},
    ];

    const DRAWER_PAGES = [
        ...NAV_PAGES,
        {id: 'model-papers', label: 'Model Papers', href: 'model-papers.html', icon: 'fa-solid fa-pen-ruler'},
        {id: 'guess-papers', label: 'Guess Papers', href: 'guess-papers.html', icon: 'fa-solid fa-book-open'},
        {id: 'study-planner', label: 'Study Planner', href: 'study-planner.html', icon: 'fa-solid fa-list-check'},
    ];

    const prefetched = new Set();

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>'"]/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[char]));
    }

    function normalizeValue(value) {
        return String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function isInternalPageLink(anchor) {
        if (!anchor || !anchor.href) return false;
        if (anchor.target && anchor.target !== '_self') return false;
        if (anchor.hasAttribute('download')) return false;
        const raw = anchor.getAttribute('href') || '';
        if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) return false;
        try {
            const url = new URL(anchor.href, window.location.href);
            return url.origin === window.location.origin && /\.html$/i.test(url.pathname);
        } catch {
            return false;
        }
    }

    function prefetchUrl(href) {
        try {
            const url = new URL(href, window.location.href);
            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname) return;
            if (prefetched.has(url.href)) return;
            prefetched.add(url.href);
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = url.href;
            link.as = 'document';
            document.head.appendChild(link);
        } catch {}
    }

    function ensureProgressBar() {
        let bar = document.getElementById('nav-progress-bar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'nav-progress-bar';
            bar.className = 'nav-progress-bar';
            bar.setAttribute('aria-hidden', 'true');
            document.body.appendChild(bar);
        }
        return bar;
    }

    function startProgressBar() {
        const bar = ensureProgressBar();
        bar.classList.remove('active');
        void bar.offsetWidth;
        bar.classList.add('active');
    }

    function bindFastNavigation() {
        // Prefetch internal links immediately on hover / touchstart / pointerdown
        const warmHandler = event => {
            const anchor = event.target.closest?.('a[href]');
            if (isInternalPageLink(anchor)) prefetchUrl(anchor.href);
        };
        document.addEventListener('pointerdown', warmHandler, {passive: true});
        document.addEventListener('touchstart', warmHandler, {passive: true});
        document.addEventListener('mouseenter', warmHandler, {capture: true, passive: true});

        // Show instant tactile feedback & progress bar on internal navigation
        document.addEventListener('click', event => {
            if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const anchor = event.target.closest?.('a[href]');
            if (!isInternalPageLink(anchor)) return;
            const targetUrl = new URL(anchor.href, window.location.href);
            if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) return;

            startProgressBar();
            document.body.classList.add('is-navigating');
        });

        // Reset progress bar if user returns via bfcache
        window.addEventListener('pageshow', () => {
            document.body.classList.remove('is-navigating');
            document.getElementById('nav-progress-bar')?.classList.remove('active');
        });

        // Idle prefetch core pages so switching tabs feels instant
        const warmCore = () => {
            const pages = [...NAV_PAGES.map(p => p.href), 'guess-papers.html'];
            pages.forEach((href, idx) => {
                setTimeout(() => prefetchUrl(href), 250 + idx * 140);
            });
        };
        if ('requestIdleCallback' in window) {
            requestIdleCallback(warmCore, {timeout: 1500});
        } else {
            setTimeout(warmCore, 600);
        }
    }

    function animateBottomNavPill(bottomNav, activePage) {
        if (!bottomNav) return;
        const items = [...bottomNav.querySelectorAll('.bottom-nav-item')];
        const activeIdx = NAV_PAGES.findIndex(p => p.id === activePage);
        if (activeIdx === -1 || !items[activeIdx]) return;

        let prevId = null;
        try { prevId = sessionStorage.getItem('dl-prev-tab'); } catch {}
        const prevIdx = NAV_PAGES.findIndex(p => p.id === prevId);

        const moveIndicator = (targetIdx, animate) => {
            const target = items[targetIdx];
            if (!target) return;
            let indicator = bottomNav.querySelector('.nav-slide-indicator');
            if (!indicator) {
                indicator = document.createElement('span');
                indicator.className = 'nav-slide-indicator';
                indicator.setAttribute('aria-hidden', 'true');
                bottomNav.prepend(indicator);
            }
            const rect = target.getBoundingClientRect();
            const parentRect = bottomNav.getBoundingClientRect();
            if (!rect.width) return;

            const x = rect.left - parentRect.left;
            if (!animate) {
                indicator.style.transition = 'none';
                indicator.style.width = `${rect.width}px`;
                indicator.style.transform = `translate3d(${x}px, 0, 0)`;
                void indicator.offsetWidth;
                indicator.style.transition = '';
            } else {
                indicator.style.width = `${rect.width}px`;
                indicator.style.transform = `translate3d(${x}px, 0, 0)`;
            }
        };

        // Glide smoothly from previous tab to current tab on arrival
        requestAnimationFrame(() => {
            if (prevIdx !== -1 && prevIdx !== activeIdx) {
                moveIndicator(prevIdx, false);
                requestAnimationFrame(() => moveIndicator(activeIdx, true));
            } else {
                moveIndicator(activeIdx, false);
            }
        });

        window.addEventListener('resize', () => moveIndicator(activeIdx, false), {passive: true});

        // Remember current tab and immediately glide on tap
        items.forEach((item, idx) => {
            item.addEventListener('click', () => {
                try { sessionStorage.setItem('dl-prev-tab', activePage); } catch {}
                if (idx !== activeIdx) {
                    items.forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                    moveIndicator(idx, true);
                }
            });
        });

        try { sessionStorage.setItem('dl-prev-tab', activePage); } catch {}
    }

    function initChrome(activePage) {
        const navRoot = document.getElementById('site-nav');
        if (navRoot) {
            navRoot.innerHTML = `
                <div class="nav-inner">
                    <a class="brand" href="index.html" aria-label="DiplomaHelper home">
                        <span class="brand-mark"><i class="fa-solid fa-book-open"></i></span>
                        <span class="brand-text">Diploma<span>Helper</span></span>
                    </a>
                    <div class="nav-links" aria-label="Primary navigation">
                        ${NAV_PAGES.map(p => `<a href="${p.href}" class="${p.id === activePage ? 'active' : ''}">${p.label}</a>`).join('')}
                    </div>
                    <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false">
                        <i class="fa-solid fa-bars"></i>
                    </button>
                </div>
            `;
        }

        const drawer = document.getElementById('mobile-menu');
        if (drawer) {
            drawer.innerHTML = `
                <div class="mobile-menu-grid">
                    ${DRAWER_PAGES.map(p => `<a href="${p.href}" class="${p.id === activePage ? 'active' : ''}"><i class="${p.icon}"></i><span>${p.label}</span></a>`).join('')}
                </div>
            `;
        }

        const toggle = document.getElementById('menu-toggle');
        if (toggle && drawer) {
            toggle.addEventListener('click', () => {
                const open = drawer.classList.toggle('open');
                toggle.setAttribute('aria-expanded', String(open));
                toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
            });
            document.addEventListener('click', event => {
                if (drawer.classList.contains('open') && !drawer.contains(event.target) && !toggle.contains(event.target)) {
                    drawer.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
                }
            });
        }

        const bottomNav = document.getElementById('bottom-nav');
        if (bottomNav) {
            bottomNav.innerHTML = NAV_PAGES.map(p => `
                <a class="bottom-nav-item ${p.id === activePage ? 'active' : ''}" href="${p.href}" ${p.id === activePage ? 'aria-current="page"' : ''}>
                    <i class="${p.icon}"></i>
                    <span>${p.label}</span>
                </a>
            `).join('');
            animateBottomNavPill(bottomNav, activePage);
        }

        const footer = document.getElementById('site-footer');
        if (footer) {
            footer.innerHTML = `
                <div class="footer-inner">
                    <a class="brand" href="index.html">
                        <span class="brand-mark"><i class="fa-solid fa-book-open"></i></span>
                        <span class="brand-text">Diploma<span>Helper</span></span>
                    </a>
                    <small>© ${new Date().getFullYear()} DiplomaHelper · Built for Telangana diploma students.</small>
                </div>
            `;
        }

        if (activePage !== 'home' && !document.getElementById('floating-back-btn')) {
            const fab = document.createElement('button');
            fab.id = 'floating-back-btn';
            fab.type = 'button';
            fab.className = 'floating-back-btn';
            fab.setAttribute('aria-label', 'Go back');
            fab.innerHTML = '<i class="fa-solid fa-arrow-left"></i><span>Back</span>';
            fab.addEventListener('click', () => {
                const stepBack = document.querySelector('#paper-back, #iq-back-subjects, #iq-back-schemes, #iq-back-categories, #tt-goto-step2, #curr-step2, #tt-goto-step1, #curr-step1');
                if (stepBack) {
                    stepBack.click();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                    return;
                }
                startProgressBar();
                if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
                    window.history.back();
                } else {
                    window.location.href = 'index.html';
                }
            });
            document.body.appendChild(fab);
        }

        bindFastNavigation();
    }

    function notificationItems(value) {
        const rows = Array.isArray(value) ? value : (Array.isArray(value?.items) ? value.items : []);
        const seen = new Set();
        return rows.map(row => {
            const title = String(row.title ?? row.Title ?? '').trim();
            const date = String(row.date ?? row.NotificationDate ?? '').trim();
            const url = String(row.url ?? row.Url ?? '').trim();
            const id = String(row.id ?? row.ID ?? '').trim();
            return {
                id,
                title,
                date,
                url,
                type: String(row.type ?? row.CircularType ?? '').trim(),
                timestamp: String(row.timestamp ?? row.timeStamp ?? date).trim()
            };
        }).filter(item => {
            if (!item.title || !item.date || !/^https:\/\/(?:www\.)?sbtet\.telangana\.gov\.in\//i.test(item.url)) return false;
            const key = item.id || `${item.title.toLowerCase()}|${item.url}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        }).sort((a, b) => new Date(b.timestamp || b.date) - new Date(a.timestamp || a.date));
    }

    function formatDate(value) {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    }

    return {escapeHtml, normalizeValue, initChrome, notificationItems, formatDate};
})();
