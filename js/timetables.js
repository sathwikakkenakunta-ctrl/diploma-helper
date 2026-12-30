document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, normalizeValue, initChrome} = window.DiplomaLearn;
    initChrome('timetables');

    const root = document.getElementById('timetables-root');
    const state = {
        data: null,
        schemeId: 'c26-mid2',
        branchCode: '',
        semester: 'ALL',
        search: '',
    };

    function formatDayHeading(isoDate) {
        const [y, m, d] = String(isoDate).split('-').map(Number);
        const dt = new Date(y, (m || 1) - 1, d || 1);
        if (Number.isNaN(dt.getTime())) return {title: isoDate, sub: ''};
        return {
            title: dt.toLocaleDateString('en-IN', {weekday: 'long', day: '2-digit', month: 'short', year: 'numeric'}),
            sub: `${String(d).padStart(2, '0')}-${String(m).padStart(2, '0')}-${y}`,
        };
    }

    function activeScheme() {
        return state.data.schemes.find(s => s.id === state.schemeId) || state.data.schemes[0];
    }

    function activeBranch(scheme) {
        return scheme.branches.find(b => b.code === state.branchCode) || scheme.branches[0];
    }

    function renderError(message) {
        root.innerHTML = `
            <div class="state-card">
                <div class="soon-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <h1>Timetables unavailable</h1>
                <p>${escapeHtml(message)}</p>
                <button class="form-button" id="tt-retry" type="button">Try again <i class="fa-solid fa-rotate-right"></i></button>
            </div>
        `;
        document.getElementById('tt-retry')?.addEventListener('click', loadData);
    }

    function renderSchedule() {
        const scheme = activeScheme();
        const branch = activeBranch(scheme);
        const term = normalizeValue(state.search);

        const filtered = branch.exams.filter(exam => {
            if (state.semester !== 'ALL' && exam.semester !== state.semester) return false;
            if (!term) return true;
            return normalizeValue(`${exam.subject} ${exam.code} ${exam.pcode} ${exam.dateDisplay} ${exam.time} ${exam.semester}`).includes(term);
        });

        // Update hero meta strip
        const metaSlots = document.getElementById('tt-meta-slots');
        if (metaSlots) metaSlots.textContent = scheme.slots.map(s => s.replace(' To ', ' – ')).join(' · ');

        // Branch header card
        const branchHeader = document.getElementById('tt-branch-header');
        if (branchHeader) {
            branchHeader.innerHTML = `
                <div>
                    <span class="tt-branch-code">${escapeHtml(branch.code)}</span>
                    <h2>${escapeHtml(branch.name)}</h2>
                    <p>${escapeHtml(scheme.fullTitle)} · ${escapeHtml(scheme.examType)}</p>
                </div>
                <span class="tt-count-chip">${filtered.length} exam${filtered.length === 1 ? '' : 's'}</span>
            `;
        }

        // Group by date
        const groupsRoot = document.getElementById('tt-groups');
        if (!groupsRoot) return;
        if (!filtered.length) {
            groupsRoot.innerHTML = `
                <div class="empty-state">
                    <i class="fa-regular fa-calendar-xmark"></i>
                    <h3>No matching exams</h3>
                    <p>Try clearing the search term or choosing another semester/branch.</p>
                </div>
            `;
            return;
        }

        const byDate = new Map();
        filtered.forEach(exam => {
            if (!byDate.has(exam.date)) byDate.set(exam.date, []);
            byDate.get(exam.date).push(exam);
        });

        const sortedDates = [...byDate.keys()].sort();
        groupsRoot.innerHTML = sortedDates.map(isoDate => {
            const heading = formatDayHeading(isoDate);
            const items = byDate.get(isoDate).sort((a, b) => {
                const aPm = a.time.includes('PM') && !a.time.startsWith('11:');
                const bPm = b.time.includes('PM') && !b.time.startsWith('11:');
                return (aPm - bPm) || a.semester.localeCompare(b.semester) || a.code.localeCompare(b.code);
            });
            return `
                <section class="tt-date-group">
                    <div class="tt-date-head">
                        <div class="tt-date-head-left">
                            <span class="tt-date-icon"><i class="fa-regular fa-calendar"></i></span>
                            <div>
                                <strong>${escapeHtml(heading.title)}</strong>
                                <small>${escapeHtml(heading.sub)}</small>
                            </div>
                        </div>
                        <span class="tt-count-chip">${items.length} paper${items.length === 1 ? '' : 's'}</span>
                    </div>
                    <div class="tt-exam-list">
                        ${items.map(exam => `
                            <article class="tt-exam-card">
                                <div class="tt-exam-main">
                                    <div class="tt-exam-tags">
                                        <span class="tt-tag tt-tag-time"><i class="fa-regular fa-clock"></i> ${escapeHtml(exam.time.replace(' To ', ' – '))}</span>
                                        <span class="tt-tag tt-tag-sem">${escapeHtml(exam.semester)}</span>
                                        ${exam.common ? '<span class="tt-tag tt-tag-common">Common</span>' : ''}
                                    </div>
                                    <h3 class="tt-exam-title">${escapeHtml(exam.subject)}</h3>
                                </div>
                                <div class="tt-exam-codes">
                                    <div class="tt-code-box">
                                        <small>Subject Code</small>
                                        <strong>${escapeHtml(exam.code)}</strong>
                                    </div>
                                    <div class="tt-code-box">
                                        <small>PCODE</small>
                                        <strong>${escapeHtml(exam.pcode)}</strong>
                                    </div>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                </section>
            `;
        }).join('');
    }

    function renderShell() {
        const scheme = activeScheme();
        if (!scheme.branches.some(b => b.code === state.branchCode)) {
            state.branchCode = scheme.branches[0]?.code || '';
        }
        if (state.semester !== 'ALL' && !scheme.semesters.includes(state.semester)) {
            state.semester = 'ALL';
        }

        const showSemPills = scheme.semesters.length > 1;

        root.innerHTML = `
            <section class="tt-hero">
                <div class="tt-hero-top">
                    <span class="tt-badge"><i class="fa-solid fa-building-columns"></i> SBTET Telangana · Hyderabad</span>
                    <span class="tt-badge tt-badge-accent"><i class="fa-solid fa-circle-check"></i> Official Schedule</span>
                </div>
                <h1>${escapeHtml(state.data.title)}</h1>
                <p class="tt-hero-sub">C-26 Scheme (I Year Mid-II), C-26 AME (II Sem Mid-I) and C-24 Scheme (IV &amp; V Sem Mid-I) — displayed directly below without needing any PDF download.</p>
                <div class="tt-meta-strip">
                    <div class="tt-meta-box">
                        <small>Exam Dates</small>
                        <strong>02, 04 &amp; 05 Jan 2027</strong>
                    </div>
                    <div class="tt-meta-box">
                        <small>Circular Issued</small>
                        <strong>${escapeHtml(state.data.issuedDate)}</strong>
                    </div>
                    <div class="tt-meta-box">
                        <small>Session Timings</small>
                        <strong id="tt-meta-slots">${escapeHtml(scheme.slots.map(s => s.replace(' To ', ' – ')).join(' · '))}</strong>
                    </div>
                </div>
            </section>

            <div class="tt-scheme-tabs" role="tablist" aria-label="Exam schemes">
                ${state.data.schemes.map(s => `
                    <button class="tt-scheme-tab ${s.id === scheme.id ? 'active' : ''}" type="button" role="tab" aria-selected="${s.id === scheme.id}" data-scheme="${escapeHtml(s.id)}">
                        <div class="tt-scheme-tab-top">
                            <strong>${escapeHtml(s.label)}</strong>
                            <span class="tt-scheme-pill">${escapeHtml(s.badge)}</span>
                        </div>
                        <span>${escapeHtml(s.branches.length)} branch${s.branches.length === 1 ? '' : 'es'} · ${escapeHtml(s.semesters.join(' & '))}</span>
                    </button>
                `).join('')}
            </div>

            <section class="tt-controls" aria-label="Filter timetable">
                <div class="tt-controls-row">
                    <div class="tt-field">
                        <label for="tt-branch-select">Branch</label>
                        <select class="tt-select" id="tt-branch-select">
                            ${scheme.branches.map(b => `<option value="${escapeHtml(b.code)}" ${b.code === state.branchCode ? 'selected' : ''}>${escapeHtml(b.code)} — ${escapeHtml(b.name)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="tt-field">
                        <label for="tt-search-input">Search subject or code</label>
                        <div class="tt-search-wrap">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input class="tt-input" id="tt-search-input" type="search" value="${escapeHtml(state.search)}" placeholder="e.g. Maths, CS-105, 261001" autocomplete="off">
                        </div>
                    </div>
                </div>
                ${showSemPills ? `
                    <div class="tt-sem-pills" role="group" aria-label="Semester filter">
                        ${['ALL', ...scheme.semesters].map(sem => `
                            <button class="tt-sem-pill ${state.semester === sem ? 'active' : ''}" type="button" data-sem="${escapeHtml(sem)}">${sem === 'ALL' ? 'All Semesters' : escapeHtml(sem)}</button>
                        `).join('')}
                    </div>
                ` : ''}
            </section>

            <div class="tt-branch-header" id="tt-branch-header"></div>
            <div class="tt-groups" id="tt-groups"></div>

            <div class="tt-ref-note">
                <i class="fa-solid fa-circle-info"></i>
                <span>Ref: <strong>${escapeHtml(state.data.reference)}</strong> · ${escapeHtml(state.data.board)}</span>
            </div>
        `;

        root.querySelectorAll('[data-scheme]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.schemeId = btn.dataset.scheme;
                state.semester = 'ALL';
                state.search = '';
                renderShell();
            });
        });

        document.getElementById('tt-branch-select')?.addEventListener('change', event => {
            state.branchCode = event.target.value;
            renderSchedule();
        });

        document.getElementById('tt-search-input')?.addEventListener('input', event => {
            state.search = event.target.value;
            renderSchedule();
        });

        root.querySelectorAll('[data-sem]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.semester = btn.dataset.sem;
                root.querySelectorAll('[data-sem]').forEach(p => p.classList.toggle('active', p.dataset.sem === state.semester));
                renderSchedule();
            });
        });

        renderSchedule();
    }

    function loadData() {
        root.innerHTML = '<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading exam timetables…</p></div>';
        fetch('./data/timetables.json', {cache: 'no-store'})
            .then(r => {
                if (!r.ok) throw new Error(`Timetable data could not be loaded (HTTP ${r.status}).`);
                return r.json();
            })
            .then(data => {
                state.data = data;
                state.schemeId = data.schemes[0]?.id || '';
                renderShell();
            })
            .catch(error => renderError(error.message || 'Unable to load timetables.'));
    }

    loadData();
});
