(() => {
    const STORAGE_KEY = 'diplomalearn-theme';
    const THEMES = [
        {id: 'classic', label: 'Classic', metaColor: '#faf8f5'},
        {id: 'nobita', label: 'Nobita', metaColor: '#fffdf2'},
        {id: 'shizuka', label: 'Shizuka', metaColor: '#fff6f9'},
    ];

    const VALID_IDS = new Set(THEMES.map(t => t.id));

    const AMBIENT_SVGS = {
        nobita: `
            <svg class="ambient-item nb-glasses" viewBox="0 0 120 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="32" cy="28" r="20" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="5"/>
                <circle cx="88" cy="28" r="20" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="5"/>
                <path d="M52 25C55 21 65 21 68 25" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round"/>
                <path d="M8 22L12 24M108 24L112 22" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>
                <path d="M22 20C24 16 29 14 34 14" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
                <path d="M78 20C80 16 85 14 90 14" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
            </svg>
            <svg class="ambient-item nb-copter" viewBox="0 0 100 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <ellipse cx="50" cy="20" rx="40" ry="7" fill="#facc15" stroke="#eab308" stroke-width="2"/>
                <ellipse cx="50" cy="20" rx="22" ry="3.5" fill="#fef08a" opacity="0.85"/>
                <rect x="46" y="18" width="8" height="36" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
                <circle cx="50" cy="18" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5"/>
                <path d="M36 60C36 52 64 52 64 60V64C64 68 36 68 36 64V60Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
                <rect x="42" y="54" width="16" height="5" rx="2.5" fill="#94a3b8"/>
            </svg>
            <svg class="ambient-item nb-bell" viewBox="0 0 96 86" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M16 32C16 20 80 20 80 32C80 42 16 42 16 32Z" fill="#ef4444" stroke="#dc2626" stroke-width="2"/>
                <path d="M22 28C32 23 64 23 74 28" stroke="#fca5a5" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="48" cy="52" r="22" fill="url(#nbBellGrad)" stroke="#d97706" stroke-width="2"/>
                <rect x="26" y="45" width="44" height="6" rx="3" fill="#ca8a04" fill-opacity="0.35"/>
                <circle cx="48" cy="58" r="4.5" fill="#78350f"/>
                <path d="M48 62.5V72" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
                <circle cx="40" cy="40" r="3" fill="#ffffff" fill-opacity="0.7"/>
                <defs>
                    <radialGradient id="nbBellGrad" cx="0.38" cy="0.3" r="0.7">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="65%" stop-color="#facc15"/>
                        <stop offset="100%" stop-color="#f59e0b"/>
                    </radialGradient>
                </defs>
            </svg>
            <svg class="ambient-item nb-pencil" viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <g transform="rotate(-38 46 46)">
                    <rect x="34" y="14" width="24" height="11" rx="4" fill="#fb7185" stroke="#e11d48" stroke-width="1.5"/>
                    <rect x="34" y="23" width="24" height="7" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
                    <rect x="34" y="30" width="24" height="38" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
                    <rect x="42" y="30" width="8" height="38" fill="#fef08a" opacity="0.65"/>
                    <path d="M34 68L46 86L58 68H34Z" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
                    <path d="M42 80L46 86L50 80H42Z" fill="#1e293b"/>
                </g>
            </svg>
            <svg class="ambient-item nb-cloud-left" viewBox="0 0 120 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M28 54H90C101 54 109 46 109 36C109 27 102 20 93 19C90 10 81 4 71 4C60 4 50 11 47 21C44 20 41 19 37 19C25 19 15 29 15 41C15 48 21 54 28 54Z" fill="#ffffff" stroke="#bae6fd" stroke-width="2.5"/>
                <path d="M30 48H88" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <svg class="ambient-item nb-cloud-right" viewBox="0 0 120 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M28 54H90C101 54 109 46 109 36C109 27 102 20 93 19C90 10 81 4 71 4C60 4 50 11 47 21C44 20 41 19 37 19C25 19 15 29 15 41C15 48 21 54 28 54Z" fill="#ffffff" stroke="#fde68a" stroke-width="2.5"/>
                <path d="M34 48H86" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,
        shizuka: `
            <svg class="ambient-item sz-sakura-tl" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <g transform="translate(48 48)">
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#f9a8d4" stroke="#f472b6" stroke-width="1.2"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.2" transform="rotate(72)"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#f9a8d4" stroke="#f472b6" stroke-width="1.2" transform="rotate(144)"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.2" transform="rotate(216)"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#f9a8d4" stroke="#f472b6" stroke-width="1.2" transform="rotate(288)"/>
                    <circle r="8.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1.2"/>
                    <circle cx="-3" cy="-2" r="1.4" fill="#db2777"/>
                    <circle cx="3" cy="-2" r="1.4" fill="#db2777"/>
                    <circle cx="0" cy="3" r="1.4" fill="#db2777"/>
                </g>
            </svg>
            <svg class="ambient-item sz-notes-tr" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M30 62V24L68 15V53" stroke="#db2777" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 34L68 25" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="22" cy="64" rx="10" ry="7.5" transform="rotate(-18 22 64)" fill="#ec4899"/>
                <ellipse cx="60" cy="55" rx="10" ry="7.5" transform="rotate(-18 60 55)" fill="#a855f7"/>
                <circle cx="20" cy="61.5" r="2.2" fill="#fbcfe8" opacity="0.8"/>
                <circle cx="58" cy="52.5" r="2.2" fill="#e9d5ff" opacity="0.8"/>
            </svg>
            <svg class="ambient-item sz-ribbon-bl" viewBox="0 0 100 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M50 38C36 16 10 14 10 34C10 52 34 50 50 38Z" fill="#f9a8d4" stroke="#ec4899" stroke-width="2"/>
                <path d="M50 38C64 16 90 14 90 34C90 52 66 50 50 38Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
                <path d="M46 42L34 68L44 62L50 44" fill="#f472b6" stroke="#db2777" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M54 42L66 68L56 62L50 44" fill="#f472b6" stroke="#db2777" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="42" y="29" width="16" height="16" rx="6" fill="#ec4899" stroke="#ffffff" stroke-width="1.8"/>
            </svg>
            <svg class="ambient-item sz-sakura-br" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <g transform="translate(48 48) rotate(22)">
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#e9d5ff" stroke="#c084fc" stroke-width="1.2"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#f9a8d4" stroke="#f472b6" stroke-width="1.2" transform="rotate(72)"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#e9d5ff" stroke="#c084fc" stroke-width="1.2" transform="rotate(144)"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#f9a8d4" stroke="#f472b6" stroke-width="1.2" transform="rotate(216)"/>
                    <path d="M0 -4C-10 -18 -14 -36 0 -42C14 -36 10 -18 0 -4Z" fill="#e9d5ff" stroke="#c084fc" stroke-width="1.2" transform="rotate(288)"/>
                    <circle r="8" fill="#fef08a" stroke="#f59e0b" stroke-width="1.2"/>
                </g>
            </svg>
            <svg class="ambient-item sz-sparkle-l" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M28 6L32.5 22.5L49 27L32.5 31.5L28 48L23.5 31.5L7 27L23.5 22.5L28 6Z" fill="#f9a8d4" stroke="#ec4899" stroke-width="1.2"/>
                <path d="M49 38L51 45L58 47L51 49L49 56L47 49L40 47L47 45L49 38Z" fill="#c4b5fd"/>
            </svg>
            <svg class="ambient-item sz-heart-r" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M32 52C32 52 10 38.5 10 22.5C10 15.5 15.5 10 22.5 10C26.8 10 30.2 12.2 32 15.4C33.8 12.2 37.2 10 41.5 10C48.5 10 54 15.5 54 22.5C54 38.5 32 52 32 52Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
                <path d="M18 22C18 18.5 20.5 16 23.5 16" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
        `,
    };

    function injectSwitcherStyles() {
        if (document.getElementById('theme-switcher-styles')) return;
        const style = document.createElement('style');
        style.id = 'theme-switcher-styles';
        style.textContent = `
            .theme-switcher {
                display: inline-flex;
                align-items: center;
                gap: 2px;
                padding: 3px;
                border-radius: 999px;
                background: linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.45) 100%);
                backdrop-filter: blur(22px) saturate(190%);
                -webkit-backdrop-filter: blur(22px) saturate(190%);
                border: 0.5px solid rgba(255, 255, 255, 0.85);
                box-shadow:
                    inset 0 1px 0.5px rgba(255, 255, 255, 0.95),
                    0 0 0 0.5px rgba(23, 22, 26, 0.08),
                    0 2px 10px rgba(23, 22, 26, 0.07);
                flex-shrink: 0;
            }

            .theme-btn {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                height: 26px;
                padding: 0 9px;
                border: 0;
                border-radius: 999px;
                background: transparent;
                color: #5e5b66;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
                white-space: nowrap;
                transition: background 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, transform 0.14s ease;
            }

            .theme-btn:hover {
                color: #17161a;
                background: rgba(255, 255, 255, 0.55);
            }

            .theme-btn:active {
                transform: scale(0.95);
            }

            .theme-dot {
                width: 9px;
                height: 9px;
                border-radius: 50%;
                flex-shrink: 0;
                display: inline-block;
            }

            .theme-dot-classic {
                background: #17161a;
                box-shadow: 0 0 0 1.5px rgba(23, 22, 26, 0.18);
            }

            .theme-dot-nobita {
                background: #2563eb;
                box-shadow: 0 0 0 1.5px #facc15;
            }

            .theme-dot-shizuka {
                background: #ec4899;
                box-shadow: 0 0 0 1.5px #fbcfe8;
            }

            .theme-btn[data-theme-choice="classic"].active {
                background: #17161a;
                color: #ffffff;
                box-shadow: 0 2px 8px rgba(23, 22, 26, 0.22);
            }
            .theme-btn[data-theme-choice="classic"].active .theme-dot-classic {
                background: #ffffff;
                box-shadow: none;
            }

            .theme-btn[data-theme-choice="nobita"].active {
                background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
                color: #ffffff;
                box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);
            }
            .theme-btn[data-theme-choice="nobita"].active .theme-dot-nobita {
                background: #facc15;
                box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.7);
            }

            .theme-btn[data-theme-choice="shizuka"].active {
                background: linear-gradient(135deg, #db2777 0%, #ec4899 100%);
                color: #ffffff;
                box-shadow: 0 2px 8px rgba(219, 39, 119, 0.3);
            }
            .theme-btn[data-theme-choice="shizuka"].active .theme-dot-shizuka {
                background: #ffffff;
                box-shadow: 0 0 0 1.5px rgba(251, 207, 232, 0.9);
            }

            @media (min-width: 769px) {
                .theme-switcher {
                    margin-left: 8px;
                }
            }

            @media (max-width: 768px) {
                .theme-switcher {
                    margin-left: auto;
                }
                .nav-inner .menu-toggle {
                    margin-left: 8px;
                }
                .theme-btn {
                    height: 26px;
                    padding: 0 7px;
                    font-size: 10.5px;
                    gap: 4px;
                }
            }

            @media (max-width: 600px) {
                .theme-btn .theme-label {
                    display: none;
                }
                .theme-btn.active .theme-label {
                    display: inline;
                }
                .theme-btn {
                    padding: 0 7px;
                }
                .theme-btn.active {
                    padding: 0 9px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved && VALID_IDS.has(saved)) return saved;
        } catch {}
        return 'classic';
    }

    function syncAmbientLayer(themeId) {
        let layer = document.getElementById('theme-ambient-layer');
        if (themeId === 'classic' || !AMBIENT_SVGS[themeId]) {
            if (layer) layer.remove();
            return;
        }
        if (!layer) {
            layer = document.createElement('div');
            layer.id = 'theme-ambient-layer';
            layer.setAttribute('aria-hidden', 'true');
            document.body.prepend(layer);
        }
        layer.className = `ambient-${themeId}`;
        layer.innerHTML = AMBIENT_SVGS[themeId];
    }

    function syncSwitcherUI(themeId) {
        document.querySelectorAll('.theme-btn[data-theme-choice]').forEach(btn => {
            const active = btn.dataset.themeChoice === themeId;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    function applyTheme(themeId, persist = true) {
        const next = VALID_IDS.has(themeId) ? themeId : 'classic';
        const html = document.documentElement;
        if (next === 'classic') {
            html.removeAttribute('data-theme');
        } else {
            html.setAttribute('data-theme', next);
        }

        const meta = THEMES.find(t => t.id === next);
        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor && meta) themeColor.setAttribute('content', meta.metaColor);

        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, next); } catch {}
        }

        if (document.body) syncAmbientLayer(next);
        syncSwitcherUI(next);
    }

    function mountSwitcher() {
        if (document.getElementById('theme-switcher')) return;
        const navInner = document.querySelector('#site-nav .nav-inner');
        if (!navInner) return;

        const switcher = document.createElement('div');
        switcher.id = 'theme-switcher';
        switcher.className = 'theme-switcher';
        switcher.setAttribute('role', 'group');
        switcher.setAttribute('aria-label', 'Color theme');
        switcher.innerHTML = THEMES.map(t => `
            <button class="theme-btn" type="button" data-theme-choice="${t.id}" aria-pressed="false" title="${t.label} theme" aria-label="${t.label} theme">
                <span class="theme-dot theme-dot-${t.id}" aria-hidden="true"></span>
                <span class="theme-label">${t.label}</span>
            </button>
        `).join('');

        switcher.addEventListener('click', event => {
            const btn = event.target.closest('.theme-btn[data-theme-choice]');
            if (!btn) return;
            applyTheme(btn.dataset.themeChoice, true);
        });

        const menuToggle = navInner.querySelector('#menu-toggle');
        if (menuToggle) {
            navInner.insertBefore(switcher, menuToggle);
        } else {
            navInner.appendChild(switcher);
        }

        syncSwitcherUI(getSavedTheme());
    }

    // Apply immediately to prevent flash of wrong theme
    const initialTheme = getSavedTheme();
    if (initialTheme !== 'classic') {
        document.documentElement.setAttribute('data-theme', initialTheme);
    }

    function init() {
        injectSwitcherStyles();
        applyTheme(getSavedTheme(), false);
        // js/common.js builds #site-nav on DOMContentLoaded; wait a microtask if needed
        if (document.querySelector('#site-nav .nav-inner')) {
            mountSwitcher();
        } else {
            requestAnimationFrame(mountSwitcher);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.ThemeEngine = {applyTheme, getTheme: getSavedTheme, themes: THEMES};
})();
