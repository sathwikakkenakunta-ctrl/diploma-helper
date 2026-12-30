document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, normalizeValue, initChrome} = window.DiplomaLearn;
    initChrome('timetables');

    const root = document.getElementById('timetables-root');

    // Simple, separated exam options (4th Sem and 5th Sem are separate!)
    const OPTIONS = [
        {
            id: 'c26-1yr',
            schemeId: 'c26-mid2',
            semester: '1YR',
            title: 'C-26 · 1st Year',
            subtitle: 'Mid-II Exam',
            timing: '11:30 AM & 3:30 PM',
            tone: 'opt-teal',
            icon: 'fa-solid fa-seedling',
        },
        {
            id: 'c26-ame-2sem',
            schemeId: 'c26-ame-mid1',
            semester: '2SEM',
            title: 'C-26 · AME 2nd Sem',
            subtitle: 'Mid-I Exam',
            timing: '11:30 AM & 3:30 PM',
            tone: 'opt-blue',
            icon: 'fa-solid fa-plane',
        },
        {
            id: 'c24-4sem',
            schemeId: 'c24-mid1',
            semester: '4SEM',
            title: 'C-24 · 4th Semester',
            subtitle: 'Mid-I Exam',
            timing: '9:30 AM & 1:30 PM',
            tone: 'opt-indigo',
            icon: 'fa-solid fa-layer-group',
        },
        {
            id: 'c24-5sem',
            schemeId: 'c24-mid1',
            semester: '5SEM',
            title: 'C-24 · 5th Semester',
            subtitle: 'Mid-I Exam',
            timing: '9:30 AM & 1:30 PM',
            tone: 'opt-purple',
            icon: 'fa-solid fa-graduation-cap',
        },
    ];

    const state = {
        data: null,
        optionId: null,   // null until user picks a scheme/semester
        branchCode: null, // null until user picks a branch
        branchSearch: '',
    };

    function getScheme(option) {
        return state.data.schemes.find(s => s.id === option.schemeId);
    }

    function getBranchesForOption(option) {
        const scheme = getScheme(option);
        if (!scheme) return [];
        return scheme.branches.filter(b => b.exams.some(e => e.semester === option.semester));
    }

    function formatSimpleDate(isoDate) {
        const [y, m, d] = String(isoDate).split('-').map(Number);
        const dt = new Date(y, (m || 1) - 1, d || 1);
        if (Number.isNaN(dt.getTime())) return isoDate;
        const dayName = dt.toLocaleDateString('en-IN', {weekday: 'short'});
        const monthName = dt.toLocaleDateString('en-IN', {month: 'short'});
        return `${dayName}, ${d} ${monthName} ${y}`;
    }

    function formatSimpleTime(raw) {
        const s = String(raw || '').replace(/\s+To\s+/i, ' – ').replace(/\b0(\d):/g, '$1:');
        const isAfternoon = /0?[1-5]:\d{2}\s*PM/i.test(s.split('–')[0]);
        return {
            label: s,
            session: isAfternoon ? 'Afternoon' : 'Morning',
            cls: isAfternoon ? 'session-pm' : 'session-am',
        };
    }

    function heroMarkup() {
        return `
            <section class="tt-hero tt-hero-compact">
                <div class="tt-hero-top">
                    <span class="tt-badge"><i class="fa-solid fa-building-columns"></i> SBTET Telangana</span>
                    <span class="tt-badge tt-badge-accent">Jan 2027</span>
                </div>
                <h1>Mid Exam Timetable</h1>
                <p class="tt-hero-sub">Exam dates: <strong>2 Jan, 4 Jan &amp; 5 Jan 2027</strong> · Pick your scheme, semester, and branch below to view your schedule.</p>
            </section>
        `;
    }

    function renderStep1() {
        state.optionId = null;
        state.branchCode = null;
        state.branchSearch = '';

        root.innerHTML = `
            ${heroMarkup()}
            <div class="tt-step-bar">
                <span class="step-pill active">1. Scheme &amp; Sem</span>
                <span class="step-pill">2. Branch</span>
                <span class="step-pill">3. Timetable</span>
            </div>
            <div class="selection-step" style="margin-bottom:14px;">
                <span class="step-number">01</span>
                <div>
                    <h2>Select your exam</h2>
                    <p>Choose your scheme and semester.</p>
                </div>
            </div>
            <div class="tt-option-grid">
                ${OPTIONS.map(opt => {
                    const count = getBranchesForOption(opt).length;
                    return `
                        <button class="tt-option-card ${opt.tone}" type="button" data-option="${opt.id}">
                            <div class="tt-option-icon"><i class="${opt.icon}"></i></div>
                            <div class="tt-option-body">
                                <strong>${escapeHtml(opt.title)}</strong>
                                <span>${escapeHtml(opt.subtitle)} · ${escapeHtml(opt.timing)}</span>
                                <small>${count} branch${count === 1 ? '' : 'es'}</small>
                            </div>
                            <i class="fa-solid fa-chevron-right tt-option-arrow"></i>
                        </button>
                    `;
                }).join('')}
            </div>
        `;

        root.querySelectorAll('[data-option]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.optionId = btn.dataset.option;
                state.branchCode = null;
                state.branchSearch = '';
                const opt = OPTIONS.find(o => o.id === state.optionId);
                const branches = getBranchesForOption(opt);
                // If only 1 branch (like AME), go straight to its timetable!
                if (branches.length === 1) {
                    state.branchCode = branches[0].code;
                    renderStep3();
                } else {
                    renderStep2();
                }
                window.scrollTo({top: 0, behavior: 'smooth'});
            });
        });
    }

    function renderStep2() {
        const option = OPTIONS.find(o => o.id === state.optionId);
        const branches = getBranchesForOption(option);

        root.innerHTML = `
            ${heroMarkup()}
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="tt-goto-step1"><i class="fa-solid fa-check"></i> ${escapeHtml(option.title)}</button>
                <span class="step-pill active">2. Branch</span>
                <span class="step-pill">3. Timetable</span>
            </div>
            <div class="selection-step" style="margin-bottom:14px;">
                <span class="step-number">02</span>
                <div>
                    <h2>Choose your branch</h2>
                    <p>${escapeHtml(option.title)} · ${escapeHtml(option.subtitle)}</p>
                </div>
            </div>
            <label class="paper-search" style="margin-bottom:14px;display:flex;">
                <i class="fa-solid fa-magnifying-glass"></i>
                <span class="sr-only">Search branch</span>
                <input id="tt-branch-search" type="search" value="${escapeHtml(state.branchSearch)}" placeholder="Search branch (e.g. CSE, Civil, Mech)" autocomplete="off">
            </label>
            <div class="tt-branch-grid" id="tt-branch-grid"></div>
        `;

        document.getElementById('tt-goto-step1')?.addEventListener('click', renderStep1);

        const paintBranches = () => {
            const term = normalizeValue(state.branchSearch);
            const visible = branches.filter(b => !term || normalizeValue(`${b.code} ${b.name}`).includes(term));
            const grid = document.getElementById('tt-branch-grid');
            if (!grid) return;
            if (!visible.length) {
                grid.innerHTML = '<div class="empty-state"><i class="fa-regular fa-folder-open"></i><h3>No branch found</h3><p>Try a different keyword.</p></div>';
                return;
            }
            grid.innerHTML = visible.map(b => `
                <button class="tt-branch-btn" type="button" data-branch="${escapeHtml(b.code)}">
                    <span class="tt-branch-code">${escapeHtml(b.code)}</span>
                    <strong>${escapeHtml(b.name)}</strong>
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            `).join('');
            grid.querySelectorAll('[data-branch]').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.branchCode = btn.dataset.branch;
                    renderStep3();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                });
            });
        };

        document.getElementById('tt-branch-search')?.addEventListener('input', e => {
            state.branchSearch = e.target.value;
            paintBranches();
        });

        paintBranches();
    }

    function renderStep3() {
        const option = OPTIONS.find(o => o.id === state.optionId);
        const branches = getBranchesForOption(option);
        const branch = branches.find(b => b.code === state.branchCode);
        if (!branch) {
            renderStep2();
            return;
        }

        const exams = branch.exams.filter(e => e.semester === option.semester);
        const byDate = new Map();
        exams.forEach(e => {
            if (!byDate.has(e.date)) byDate.set(e.date, []);
            byDate.get(e.date).push(e);
        });
        const sortedDates = [...byDate.keys()].sort();

        root.innerHTML = `
            ${heroMarkup()}
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="tt-goto-step1"><i class="fa-solid fa-check"></i> ${escapeHtml(option.title)}</button>
                ${branches.length > 1
                    ? `<button class="step-pill done" type="button" id="tt-goto-step2"><i class="fa-solid fa-check"></i> ${escapeHtml(branch.code)}</button>`
                    : `<span class="step-pill done"><i class="fa-solid fa-check"></i> ${escapeHtml(branch.code)}</span>`
                }
                <span class="step-pill active">3. Timetable</span>
            </div>

            <div class="tt-selected-card">
                <div>
                    <span class="tt-branch-code">${escapeHtml(branch.code)}</span>
                    <h2>${escapeHtml(branch.name)}</h2>
                    <p>${escapeHtml(option.title)} · ${escapeHtml(option.subtitle)} · ${exams.length} exam${exams.length === 1 ? '' : 's'}</p>
                </div>
                <button class="tt-change-btn" type="button" id="tt-change-btn">
                    <i class="fa-solid fa-repeat"></i> Change
                </button>
            </div>

            <div class="tt-simple-days">
                ${sortedDates.map(isoDate => {
                    const dayExams = byDate.get(isoDate).sort((a, b) => {
                        const aPm = formatSimpleTime(a.time).session === 'Afternoon' ? 1 : 0;
                        const bPm = formatSimpleTime(b.time).session === 'Afternoon' ? 1 : 0;
                        return (aPm - bPm) || a.code.localeCompare(b.code);
                    });
                    return `
                        <section class="tt-simple-day">
                            <div class="tt-simple-day-head">
                                <i class="fa-regular fa-calendar"></i>
                                <strong>${escapeHtml(formatSimpleDate(isoDate))}</strong>
                                <span>${dayExams.length} exam${dayExams.length === 1 ? '' : 's'}</span>
                            </div>
                            <div class="tt-simple-rows">
                                ${dayExams.map(exam => {
                                    const t = formatSimpleTime(exam.time);
                                    return `
                                        <div class="tt-simple-row">
                                            <div class="tt-simple-time ${t.cls}">
                                                <small>${t.session}</small>
                                                <strong>${escapeHtml(t.label)}</strong>
                                            </div>
                                            <div class="tt-simple-info">
                                                <h3>${escapeHtml(exam.subject)}</h3>
                                                <p>
                                                    <span>Code: <strong>${escapeHtml(exam.code)}</strong></span>
                                                    <span>PCODE: <strong>${escapeHtml(exam.pcode)}</strong></span>
                                                    ${exam.common ? '<span class="tt-common-dot">Common</span>' : ''}
                                                </p>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </section>
                    `;
                }).join('')}
            </div>

            <div class="tt-ref-note">
                <i class="fa-solid fa-circle-info"></i>
                <span>Official SBTET Telangana schedule · Ref: <strong>${escapeHtml(state.data.reference)}</strong></span>
            </div>
        `;

        document.getElementById('tt-goto-step1')?.addEventListener('click', renderStep1);
        document.getElementById('tt-goto-step2')?.addEventListener('click', renderStep2);
        document.getElementById('tt-change-btn')?.addEventListener('click', () => {
            if (branches.length > 1) renderStep2();
            else renderStep1();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    }

    function loadData() {
        root.innerHTML = '<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading exam options…</p></div>';
        fetch('./data/timetables.json', {cache: 'no-store'})
            .then(r => {
                if (!r.ok) throw new Error(`Timetable data could not be loaded (HTTP ${r.status}).`);
                return r.json();
            })
            .then(data => {
                state.data = data;
                renderStep1();
            })
            .catch(error => {
                root.innerHTML = `
                    <div class="state-card">
                        <div class="soon-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
                        <h1>Timetables unavailable</h1>
                        <p>${escapeHtml(error.message || 'Unable to load timetables.')}</p>
                        <button class="form-button" id="tt-retry" type="button">Try again <i class="fa-solid fa-rotate-right"></i></button>
                    </div>
                `;
                document.getElementById('tt-retry')?.addEventListener('click', loadData);
            });
    }

    loadData();
});
