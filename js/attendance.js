document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, normalizeValue, initChrome} = window.DiplomaLearn;
    initChrome('attendance');

    const form = document.getElementById('attendance-form');
    const pinInput = document.getElementById('attendance-pin');
    const status = document.getElementById('attendance-status');
    const dashboard = document.getElementById('attendance-dashboard');
    const savedPin = localStorage.getItem('sbtet_pin');
    if (savedPin) pinInput.value = savedPin;

    function showStatus(message, isError = false, canRetry = false) {
        status.textContent = '';
        status.className = `attendance-status visible${isError ? ' is-error' : ''}`;
        const span = document.createElement('span');
        span.textContent = message;
        status.append(span);
        if (canRetry) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'attendance-retry';
            btn.textContent = 'Retry';
            btn.addEventListener('click', () => form.requestSubmit());
            status.append(btn);
        }
    }

    function monthIndex(value) {
        return ['january','february','march','april','may','june','july','august','september','october','november','december']
            .indexOf(normalizeValue(value).split(' ')[0]);
    }

    function parseCalendarDate(record, mIndex, year) {
        const raw = String(record.Date || '').trim();
        let match = raw.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
        if (match) return new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
        match = raw.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
        if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
        const day = Number(record.Day);
        return Number.isInteger(day) && day > 0 ? new Date(year, mIndex, day) : null;
    }

    function renderDashboard(data) {
        const summary = data.Table[0] || {};
        const daily = data.Table1 || [];
        const months = {};
        daily.forEach(r => {
            const m = r.AttendanceMonth || 'Other';
            (months[m] ??= []).push(r);
        });
        const safe = v => escapeHtml(v ?? '—');
        const monthMarkup = Object.entries(months).map(([month, records]) => {
            const year = Number(records[0]?.yr) || new Date().getFullYear();
            const mIdx = monthIndex(month);
            const firstDay = mIdx > -1 ? new Date(year, mIdx, 1).getDay() : 0;
            const byDay = new Map();
            records.forEach((rec, i) => {
                const dt = parseCalendarDate(rec, mIdx, year);
                const d = dt?.getDate() || Number(rec.Day) || i + 1;
                if (!byDay.has(d)) byDay.set(d, rec);
            });
            const lastDay = Math.max(28, ...byDay.keys());
            const cellsCount = Math.ceil((firstDay + lastDay) / 7) * 7;
            const cells = Array.from({length: cellsCount}, (_, i) => {
                const dayNum = i - firstDay + 1;
                const rec = byDay.get(dayNum);
                if (!rec) return '<div class="attendance-day attendance-day-empty" aria-hidden="true"></div>';
                const state = String(rec.Status || '-').toUpperCase();
                const cls = ['P','A','W','H','E'].includes(state) ? state : 'dash';
                return `<div class="attendance-day status-${cls}" title="${safe(rec.Date)}: ${safe(rec.Status)}"><span>${safe(rec.Day || dayNum)}</span><small>${safe(rec.Status || '-')}</small></div>`;
            }).join('');
            return `
                <section class="attendance-month">
                    <div class="attendance-month-head"><span>${safe(month)} ${safe(records[0]?.yr || '')}</span><span>${records.length} days</span></div>
                    <div class="attendance-calendar-grid">
                        <span class="attendance-weekday">Sun</span><span class="attendance-weekday">Mon</span><span class="attendance-weekday">Tue</span><span class="attendance-weekday">Wed</span><span class="attendance-weekday">Thu</span><span class="attendance-weekday">Fri</span><span class="attendance-weekday">Sat</span>
                        ${cells}
                    </div>
                </section>
            `;
        }).join('');

        dashboard.innerHTML = `
            <article class="attendance-student-card">
                <div class="attendance-student-top">
                    <div>
                        <small style="opacity:.75;font-weight:700;text-transform:uppercase;letter-spacing:1px;font-size:10px;">Student record</small>
                        <h2>${safe(summary.Name || 'Student')}</h2>
                        <p style="margin:0;opacity:.8;font-size:12.5px;">PIN ${safe(summary.Pin)} • College ${safe(summary.CollegeCode)}</p>
                    </div>
                    <div class="attendance-percentage" style="text-align:right;">
                        <strong>${safe(summary.Percentage)}%</strong>
                        <span style="font-size:11px;opacity:.78;">Current</span>
                    </div>
                </div>
                <div class="attendance-tags">
                    <span>Scheme ${safe(summary.Scheme)}</span>
                    <span>Semester ${safe(summary.Semester)}</span>
                    <span>Branch ${safe(summary.BranchCode)}</span>
                </div>
                <div class="attendance-stats">
                    <div><strong>${safe(summary.NumberOfDaysPresent)}</strong><span>Present</span></div>
                    <div><strong>${safe(summary.WorkingDays)}</strong><span>Working</span></div>
                    <div><strong>${safe(summary.ExamsNDP || summary.NumberOfDaysPresent)}</strong><span>Exam NDP</span></div>
                    <div><strong>${safe(summary.TotalPercentage)}%</strong><span>Total %</span></div>
                </div>
            </article>
            <div class="attendance-record-heading">
                <h2 style="font-family:var(--font-display);margin:0;">Attendance calendar</h2>
                <div class="attendance-legend">
                    <span><i class="status-dot status-P"></i> Present</span>
                    <span><i class="status-dot status-A"></i> Absent</span>
                    <span><i class="status-dot status-W"></i> Sunday</span>
                    <span><i class="status-dot status-H"></i> Holiday</span>
                    <span><i class="status-dot status-E"></i> Error</span>
                </div>
            </div>
            <div class="attendance-months">${monthMarkup || '<div class="empty-state">No daily records were returned.</div>'}</div>
        `;
    }

    document.getElementById('attendance-save')?.addEventListener('click', () => {
        const pin = pinInput.value.trim();
        if (!pin) return showStatus('Please enter your PIN.', true);
        localStorage.setItem('sbtet_pin', pin);
        showStatus('PIN saved successfully.');
    });

    document.getElementById('attendance-clear')?.addEventListener('click', () => {
        localStorage.removeItem('sbtet_pin');
        pinInput.value = '';
        dashboard.innerHTML = '';
        showStatus('Saved PIN cleared.');
    });

    form?.addEventListener('submit', async event => {
        event.preventDefault();
        const pin = pinInput.value.trim();
        if (!pin) return showStatus('Please enter your PIN.', true);
        localStorage.setItem('sbtet_pin', pin);
        const button = document.getElementById('attendance-submit');
        button.disabled = true;
        button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading';
        dashboard.innerHTML = '';
        showStatus('Fetching attendance data…');
        try {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 20000);
            let response;
            try {
                response = await fetch('https://sbtet-proxy.vakkenakunta.workers.dev/', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({pin}),
                    cache: 'no-store',
                    credentials: 'omit',
                    signal: controller.signal
                });
            } finally {
                clearTimeout(timeout);
            }
            const text = await response.text();
            let data = null;
            try {
                data = JSON.parse(text);
                if (typeof data === 'string') data = JSON.parse(data);
            } catch {}
            if (!response.ok) throw new Error(data?.error || `Attendance request failed (HTTP ${response.status}).`);
            if (!data?.Table?.length) throw new Error('No record found for this PIN.');
            renderDashboard(data);
            showStatus('Attendance loaded successfully.');
        } catch (error) {
            showStatus(error instanceof Error ? error.message : 'Attendance is temporarily unavailable.', true, true);
        } finally {
            button.disabled = false;
            button.innerHTML = 'Get attendance <i class="fa-solid fa-arrow-right"></i>';
        }
    });
});
