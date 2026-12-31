(() => {
    const STORAGE_KEY = 'diplomalearn-theme';

    const THEME_GROUPS = [
        {
            label: 'Default',
            items: [
                {id: 'classic', label: 'Classic', sub: 'Clean pastel', metaColor: '#faf8f5', dotA: '#17161a', dotB: '#d6d3d1'},
            ],
        },
        {
            label: 'Characters',
            items: [
                {id: 'nobita', label: 'Nobita', sub: 'Sunlit yellow & blue', metaColor: '#fffdf2', dotA: '#2563eb', dotB: '#facc15'},
                {id: 'shizuka', label: 'Shizuka', sub: 'Sakura pink & lavender', metaColor: '#fff6f9', dotA: '#ec4899', dotB: '#fbcfe8'},
            ],
        },
        {
            label: 'Heroes',
            items: [
                {id: 'spiderman', label: 'Spider-Man', sub: 'Web crimson & blue', metaColor: '#fff5f5', dotA: '#dc2626', dotB: '#1d4ed8'},
                {id: 'ironman', label: 'Iron Man', sub: 'Stark red, gold & cyan', metaColor: '#fffaf0', dotA: '#b91c1c', dotB: '#f59e0b'},
                {id: 'captainamerica', label: 'Captain America', sub: 'Navy, shield red & silver', metaColor: '#f8fafc', dotA: '#1e3a8a', dotB: '#dc2626'},
                {id: 'wolverine', label: 'Wolverine', sub: 'Golden yellow & slate', metaColor: '#fffdf0', dotA: '#eab308', dotB: '#0f172a'},
                {id: 'hulk', label: 'Hulk', sub: 'Gamma green & purple', metaColor: '#f2fcf5', dotA: '#16a34a', dotB: '#6d28d9'},
            ],
        },
    ];

    const THEMES = THEME_GROUPS.flatMap(g => g.items);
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
                <defs>
                    <radialGradient id="nbBellGrad" cx="0.38" cy="0.3" r="0.7">
                        <stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#facc15"/><stop offset="100%" stop-color="#f59e0b"/>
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
            </svg>
            <svg class="ambient-item nb-cloud-right" viewBox="0 0 120 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M28 54H90C101 54 109 46 109 36C109 27 102 20 93 19C90 10 81 4 71 4C60 4 50 11 47 21C44 20 41 19 37 19C25 19 15 29 15 41C15 48 21 54 28 54Z" fill="#ffffff" stroke="#fde68a" stroke-width="2.5"/>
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
                </g>
            </svg>
            <svg class="ambient-item sz-notes-tr" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M30 62V24L68 15V53" stroke="#db2777" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 34L68 25" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="22" cy="64" rx="10" ry="7.5" transform="rotate(-18 22 64)" fill="#ec4899"/>
                <ellipse cx="60" cy="55" rx="10" ry="7.5" transform="rotate(-18 60 55)" fill="#a855f7"/>
            </svg>
            <svg class="ambient-item sz-ribbon-bl" viewBox="0 0 100 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M50 38C36 16 10 14 10 34C10 52 34 50 50 38Z" fill="#f9a8d4" stroke="#ec4899" stroke-width="2"/>
                <path d="M50 38C64 16 90 14 90 34C90 52 66 50 50 38Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
                <path d="M46 42L34 68L44 62L50 44" fill="#f472b6" stroke="#db2777" stroke-width="1.5"/>
                <path d="M54 42L66 68L56 62L50 44" fill="#f472b6" stroke="#db2777" stroke-width="1.5"/>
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
            </svg>
            <svg class="ambient-item sz-heart-r" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M32 52C32 52 10 38.5 10 22.5C10 15.5 15.5 10 22.5 10C26.8 10 30.2 12.2 32 15.4C33.8 12.2 37.2 10 41.5 10C48.5 10 54 15.5 54 22.5C54 38.5 32 52 32 52Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
            </svg>
        `,
        spiderman: `
            <svg class="ambient-item sp-web-tl" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0 0L135 28M0 0L110 80M0 0L68 122M0 0L18 136" stroke="#1d4ed8" stroke-opacity="0.35" stroke-width="1.6"/>
                <path d="M38 8C34 22 25 32 10 38M72 15C65 40 46 59 18 70M108 23C97 62 68 92 26 108" stroke="#dc2626" stroke-opacity="0.35" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <svg class="ambient-item sp-web-br" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0 0L135 28M0 0L110 80M0 0L68 122M0 0L18 136" stroke="#1d4ed8" stroke-opacity="0.32" stroke-width="1.6"/>
                <path d="M38 8C34 22 25 32 10 38M72 15C65 40 46 59 18 70M108 23C97 62 68 92 26 108" stroke="#dc2626" stroke-opacity="0.32" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <svg class="ambient-item sp-spider" viewBox="0 0 80 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <line x1="40" y1="0" x2="40" y2="30" stroke="#94a3b8" stroke-width="1.6"/>
                <ellipse cx="40" cy="40" rx="8" ry="10" fill="#dc2626" stroke="#1e293b" stroke-width="1.8"/>
                <ellipse cx="40" cy="56" rx="11" ry="13" fill="#1e293b"/>
                <path d="M32 38L16 28L12 18M48 38L64 28L68 18M31 44L12 42L8 34M49 44L68 42L72 34M31 52L14 58L10 70M49 52L66 58L70 70M33 60L20 72L22 82M47 60L60 72L58 82" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg class="ambient-item sp-lens" viewBox="0 0 110 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 20C22 14 42 22 48 44C30 48 14 40 12 20Z" fill="#ffffff" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M98 20C88 14 68 22 62 44C80 48 96 40 98 20Z" fill="#ffffff" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>
                <path d="M20 26C26 24 34 27 38 35" stroke="#dbeafe" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M90 26C84 24 76 27 72 35" stroke="#dbeafe" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
            <svg class="ambient-item sp-city" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="10" y="42" width="18" height="44" rx="2" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
                <rect x="34" y="20" width="24" height="66" rx="2" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
                <rect x="64" y="34" width="20" height="52" rx="2" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
                <path d="M46 10V20" stroke="#1d4ed8" stroke-width="2"/>
            </svg>
        `,
        ironman: `
            <svg class="ambient-item im-reactor" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="50" cy="50" r="42" fill="#ecfeff" fill-opacity="0.7" stroke="#06b6d4" stroke-width="3"/>
                <circle cx="50" cy="50" r="32" stroke="#0891b2" stroke-width="5" stroke-dasharray="10 10"/>
                <circle cx="50" cy="50" r="19" fill="#cffafe" stroke="#06b6d4" stroke-width="3"/>
                <path d="M50 32L66 60H34L50 32Z" fill="#ffffff" stroke="#0891b2" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="50" cy="51" r="6" fill="#22d3ee"/>
            </svg>
            <svg class="ambient-item im-helmet" viewBox="0 0 84 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M42 8C22 8 14 24 14 44V68L28 86H56L70 68V44C70 24 62 8 42 8Z" fill="#dc2626" stroke="#991b1b" stroke-width="2.2"/>
                <path d="M26 22H58L60 44L52 78H32L24 44L26 22Z" fill="#facc15" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/>
                <path d="M24 44L38 48L36 53L22 50Z" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
                <path d="M60 44L46 48L48 53L62 50Z" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
                <rect x="34" y="68" width="16" height="4" rx="2" fill="#991b1b" opacity="0.65"/>
            </svg>
            <svg class="ambient-item im-hud" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="50" cy="50" r="44" stroke="#d97706" stroke-width="1.5" stroke-dasharray="14 8"/>
                <circle cx="50" cy="50" r="34" stroke="#06b6d4" stroke-width="1.5" stroke-dasharray="6 12"/>
                <polygon points="50,24 72,37 72,63 50,76 28,63 28,37" stroke="#b91c1c" stroke-width="1.6" fill="none" opacity="0.55"/>
            </svg>
            <svg class="ambient-item im-repulsor" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="44" cy="44" r="36" stroke="#f59e0b" stroke-width="3" fill="#fef3c7" fill-opacity="0.45"/>
                <circle cx="44" cy="44" r="24" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="8 6"/>
                <circle cx="44" cy="44" r="14" fill="#cffafe" stroke="#06b6d4" stroke-width="3"/>
                <circle cx="44" cy="44" r="6" fill="#ffffff"/>
            </svg>
        `,
        captainamerica: `
            <svg class="ambient-item ca-shield" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="50" cy="50" r="45" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
                <circle cx="50" cy="50" r="35" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="25" fill="#dc2626"/>
                <circle cx="50" cy="50" r="16" fill="#1e3a8a"/>
                <path d="M50 36L53.8 45.2L63.8 45.8L56.1 52.3L58.5 62L50 56.7L41.5 62L43.9 52.3L36.2 45.8L46.2 45.2L50 36Z" fill="#f8fafc"/>
            </svg>
            <svg class="ambient-item ca-wing-l" viewBox="0 0 96 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M10 18C28 14 58 20 84 36C64 38 48 36 34 32C46 42 58 46 72 48C50 54 26 48 10 34V18Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M22 24L60 34" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg class="ambient-item ca-star" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M38 8L46.2 27.6L67.4 29.3L51.3 43.2L56.2 64L38 52.8L19.8 64L24.7 43.2L8.6 29.3L29.8 27.6L38 8Z" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="38" cy="38" r="7" fill="#dc2626"/>
            </svg>
            <svg class="ambient-item ca-shield-sm" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="50" cy="50" r="44" stroke="#1e3a8a" stroke-width="4" stroke-dasharray="16 8" fill="none"/>
                <circle cx="50" cy="50" r="30" stroke="#dc2626" stroke-width="3" fill="none"/>
                <circle cx="50" cy="50" r="14" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
            </svg>
        `,
        wolverine: `
            <svg class="ambient-item wv-claws-tr" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M18 82C32 54 50 30 74 10C58 34 42 58 26 84Z" fill="#cbd5e1" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
                <path d="M34 86C46 58 62 34 84 14C70 38 54 62 42 88Z" fill="#e2e8f0" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 88C60 62 74 38 92 22C80 44 68 66 58 90Z" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            <svg class="ambient-item wv-claws-bl" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M18 82C32 54 50 30 74 10C58 34 42 58 26 84Z" fill="#facc15" fill-opacity="0.55" stroke="#ca8a04" stroke-width="1.8"/>
                <path d="M34 86C46 58 62 34 84 14C70 38 54 62 42 88Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
                <path d="M50 88C60 62 74 38 92 22C80 44 68 66 58 90Z" fill="#facc15" fill-opacity="0.55" stroke="#ca8a04" stroke-width="1.8"/>
            </svg>
            <svg class="ambient-item wv-mask" viewBox="0 0 96 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M10 10L34 32H62L86 10L78 58L60 72H36L18 58L10 10Z" fill="#facc15" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M10 10L38 42L26 58L18 58L10 10Z" fill="#0f172a"/>
                <path d="M86 10L58 42L70 58L78 58L86 10Z" fill="#0f172a"/>
                <path d="M26 44L40 48L36 53L24 50Z" fill="#ffffff"/>
                <path d="M70 44L56 48L60 53L72 50Z" fill="#ffffff"/>
            </svg>
            <svg class="ambient-item wv-tags" viewBox="0 0 76 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M28 6C28 22 24 30 24 36M46 6C46 22 50 30 50 36" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>
                <rect x="14" y="34" width="28" height="44" rx="10" transform="rotate(-10 14 34)" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
                <rect x="34" y="38" width="28" height="44" rx="10" transform="rotate(8 34 38)" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
                <path d="M40 52H54M40 60H52" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
            </svg>
        `,
        hulk: `
            <svg class="ambient-item hk-gamma" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="50" cy="50" r="44" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="2.5"/>
                <path d="M50 50L26 16A40 40 0 0 1 74 16Z" fill="#15803d" fill-opacity="0.82"/>
                <path d="M50 50L86 60A40 40 0 0 1 62 88Z" fill="#6d28d9" fill-opacity="0.72"/>
                <path d="M50 50L38 88A40 40 0 0 1 14 60Z" fill="#15803d" fill-opacity="0.82"/>
                <circle cx="50" cy="50" r="11" fill="#f2fcf5" stroke="#15803d" stroke-width="3"/>
            </svg>
            <svg class="ambient-item hk-hex-l" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <polygon points="42,8 72,25 72,59 42,76 12,59 12,25" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>
                <polygon points="42,20 60,31 60,53 42,64 24,53 24,31" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>
            </svg>
            <svg class="ambient-item hk-molecule" viewBox="0 0 100 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M24 52L50 28L76 46L54 68L24 52Z" stroke="#15803d" stroke-width="2.5" fill="none"/>
                <circle cx="24" cy="52" r="9" fill="#86efac" stroke="#15803d" stroke-width="2"/>
                <circle cx="50" cy="28" r="11" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
                <circle cx="76" cy="46" r="8" fill="#86efac" stroke="#15803d" stroke-width="2"/>
                <circle cx="54" cy="68" r="8.5" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2"/>
            </svg>
            <svg class="ambient-item hk-gamma-sm" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="45" cy="45" r="38" stroke="#6d28d9" stroke-width="2.5" stroke-dasharray="10 8" fill="none"/>
                <circle cx="45" cy="45" r="24" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 6" fill="#dcfce7" fill-opacity="0.45"/>
            </svg>
        `,
    };

    function injectSwitcherStyles() {
        if (document.getElementById('theme-switcher-styles')) return;
        const style = document.createElement('style');
        style.id = 'theme-switcher-styles';
        style.textContent = `
            .theme-dropdown {
                position: relative;
                flex-shrink: 0;
            }

            .theme-menu-trigger {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                height: 32px;
                padding: 0 11px;
                border-radius: 999px;
                background: linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.48) 100%);
                backdrop-filter: blur(18px) saturate(180%);
                -webkit-backdrop-filter: blur(18px) saturate(180%);
                border: 0.5px solid rgba(255, 255, 255, 0.88);
                box-shadow:
                    inset 0 1px 0.5px rgba(255, 255, 255, 0.96),
                    0 0 0 0.5px rgba(23, 22, 26, 0.09),
                    0 2px 10px rgba(23, 22, 26, 0.07);
                color: #17161a;
                font-size: 11.5px;
                font-weight: 600;
                cursor: pointer;
                white-space: nowrap;
                transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s ease;
            }

            .theme-menu-trigger:active {
                transform: scale(0.95);
            }

            .theme-trigger-chevron {
                font-size: 9px;
                opacity: 0.6;
                transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
            }

            .theme-dropdown.open .theme-trigger-chevron {
                transform: rotate(180deg);
            }

            .theme-swatch {
                width: 11px;
                height: 11px;
                border-radius: 50%;
                flex-shrink: 0;
                display: inline-block;
                background: linear-gradient(135deg, var(--dot-a, #17161a) 50%, var(--dot-b, #d6d3d1) 50%);
                box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.9), 0 0 0 2px rgba(23, 22, 26, 0.1);
            }

            .theme-menu-panel {
                position: absolute;
                top: calc(100% + 8px);
                right: 0;
                z-index: 60;
                width: 232px;
                max-height: min(72vh, 460px);
                overflow-y: auto;
                padding: 8px;
                border-radius: 20px;
                background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.78) 100%);
                backdrop-filter: blur(18px) saturate(180%);
                -webkit-backdrop-filter: blur(18px) saturate(180%);
                border: 0.5px solid rgba(255, 255, 255, 0.92);
                box-shadow:
                    inset 0 1px 0.5px rgba(255, 255, 255, 0.98),
                    0 0 0 0.5px rgba(23, 22, 26, 0.08),
                    0 18px 42px rgba(23, 22, 26, 0.18);
                opacity: 0;
                visibility: hidden;
                transform: translate3d(0, -6px, 0) scale(0.97);
                transform-origin: top right;
                backface-visibility: hidden;
                contain: layout style;
                pointer-events: none;
                transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease, visibility 0.18s ease;
            }

            .theme-dropdown.open .theme-menu-panel {
                opacity: 1;
                visibility: visible;
                transform: translate3d(0, 0, 0) scale(1);
                pointer-events: auto;
            }

            .theme-group-label {
                padding: 6px 10px 4px;
                font-size: 9.5px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.8px;
                color: #777482;
            }

            .theme-option {
                width: 100%;
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 8px 10px;
                border: 0;
                border-radius: 12px;
                background: transparent;
                color: #17161a;
                text-align: left;
                cursor: pointer;
                transition: background 0.16s ease;
            }

            .theme-option:hover {
                background: rgba(23, 22, 26, 0.055);
            }

            .theme-option.active {
                background: rgba(23, 22, 26, 0.09);
            }

            .theme-option .theme-swatch {
                width: 16px;
                height: 16px;
            }

            .theme-option-text {
                flex: 1;
                min-width: 0;
            }

            .theme-option-text strong {
                display: block;
                font-size: 12.5px;
                font-weight: 600;
                line-height: 1.2;
            }

            .theme-option-text small {
                display: block;
                font-size: 10px;
                color: #6f6c78;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .theme-option-check {
                font-size: 11px;
                color: #17161a;
                opacity: 0;
            }

            .theme-option.active .theme-option-check {
                opacity: 1;
            }

            @media (min-width: 769px) {
                .theme-dropdown {
                    margin-left: 8px;
                }
            }

            @media (max-width: 768px) {
                .theme-dropdown {
                    margin-left: auto;
                }
                .nav-inner .menu-toggle {
                    margin-left: 8px;
                }
                .theme-menu-panel {
                    right: -42px;
                    width: min(244px, calc(100vw - 28px));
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

    function findTheme(id) {
        return THEMES.find(t => t.id === id) || THEMES[0];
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
        const meta = findTheme(themeId);
        const swatch = document.getElementById('theme-trigger-swatch');
        if (swatch) {
            swatch.style.setProperty('--dot-a', meta.dotA);
            swatch.style.setProperty('--dot-b', meta.dotB);
        }
        const label = document.getElementById('theme-trigger-label');
        if (label) label.textContent = themeId === 'classic' ? 'Theme' : meta.label;

        document.querySelectorAll('.theme-option[data-theme-choice]').forEach(btn => {
            const active = btn.dataset.themeChoice === themeId;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-checked', String(active));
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

        const meta = findTheme(next);
        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor && meta) themeColor.setAttribute('content', meta.metaColor);

        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, next); } catch {}
        }

        if (document.body) syncAmbientLayer(next);
        syncSwitcherUI(next);
    }

    function mountSwitcher() {
        if (document.getElementById('theme-dropdown')) return;
        const navInner = document.querySelector('#site-nav .nav-inner');
        if (!navInner) return;

        const wrap = document.createElement('div');
        wrap.id = 'theme-dropdown';
        wrap.className = 'theme-dropdown';

        const groupsHtml = THEME_GROUPS.map(group => `
            <div class="theme-group-label">${group.label}</div>
            ${group.items.map(t => `
                <button class="theme-option" type="button" role="menuitemradio" aria-checked="false" data-theme-choice="${t.id}">
                    <span class="theme-swatch" style="--dot-a:${t.dotA};--dot-b:${t.dotB}" aria-hidden="true"></span>
                    <span class="theme-option-text">
                        <strong>${t.label}</strong>
                        <small>${t.sub}</small>
                    </span>
                    <i class="fa-solid fa-check theme-option-check" aria-hidden="true"></i>
                </button>
            `).join('')}
        `).join('');

        wrap.innerHTML = `
            <button class="theme-menu-trigger" id="theme-menu-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="theme-menu-panel">
                <span class="theme-swatch" id="theme-trigger-swatch" aria-hidden="true"></span>
                <span id="theme-trigger-label">Theme</span>
                <i class="fa-solid fa-chevron-down theme-trigger-chevron" aria-hidden="true"></i>
            </button>
            <div class="theme-menu-panel" id="theme-menu-panel" role="menu" aria-label="Choose theme">
                ${groupsHtml}
            </div>
        `;

        const trigger = wrap.querySelector('#theme-menu-trigger');
        const setOpen = open => {
            wrap.classList.toggle('open', open);
            trigger.setAttribute('aria-expanded', String(open));
        };

        trigger.addEventListener('click', e => {
            e.stopPropagation();
            setOpen(!wrap.classList.contains('open'));
        });

        wrap.addEventListener('click', e => {
            const btn = e.target.closest('.theme-option[data-theme-choice]');
            if (!btn) return;
            applyTheme(btn.dataset.themeChoice, true);
            setOpen(false);
        });

        document.addEventListener('click', e => {
            if (wrap.classList.contains('open') && !wrap.contains(e.target)) setOpen(false);
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && wrap.classList.contains('open')) setOpen(false);
        });

        const menuToggle = navInner.querySelector('#menu-toggle');
        if (menuToggle) {
            navInner.insertBefore(wrap, menuToggle);
        } else {
            navInner.appendChild(wrap);
        }

        syncSwitcherUI(getSavedTheme());
    }

    // Immediate pre-paint attribute sync
    const initialTheme = getSavedTheme();
    if (initialTheme !== 'classic') {
        document.documentElement.setAttribute('data-theme', initialTheme);
    }

    function init() {
        injectSwitcherStyles();
        applyTheme(getSavedTheme(), false);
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
