document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, normalizeValue, initChrome} = window.DiplomaLearn;
    initChrome('papers');

    const browser = document.getElementById('paper-browser');
    const paperCache = {records: null, promise: null};

    function getPaperRecords() {
        if (paperCache.records) return Promise.resolve(paperCache.records);
        if (paperCache.promise) return paperCache.promise;
        paperCache.promise = fetch('./grouped_papers.json', {cache: 'no-store'})
            .then(response => {
                if (!response.ok) throw new Error(`Paper data could not be loaded (HTTP ${response.status}).`);
                return response.json();
            })
            .then(source => {
                const records = [];
                const seen = new Set();
                function walk(value, topBranch = '', groupKey = '') {
                    if (Array.isArray(value)) {
                        value.forEach(record => {
                            if (!record || typeof record !== 'object') return;
                            const url = String(record.url || '').trim();
                            if (!/^https?:\/\//i.test(url)) return;
                            const item = {
                                ...record,
                                branch: String(record.branch || topBranch).trim(),
                                semester: String(record.semester || groupKey).trim() || 'Unknown',
                                subject: String(record.subject || record.title || 'Untitled subject').trim(),
                            };
                            const key = [url, normalizeValue(item.subject), normalizeValue(item.year), normalizeValue(item.paper_type)].join('|');
                            if (!seen.has(key)) { seen.add(key); records.push(item); }
                        });
                        return;
                    }
                    if (!value || typeof value !== 'object') return;
                    Object.entries(value).forEach(([key, nested]) => walk(nested, topBranch || key, groupKey || key));
                }
                walk(source);
                paperCache.records = records;
                return records;
            })
            .finally(() => { paperCache.promise = null; });
        return paperCache.promise;
    }

    function paperOptions(records, field) {
        return [...new Set(records.map(r => String(r[field] || '').trim()).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b, undefined, {numeric: true}));
    }

    function paperOptionLabel(value, field) {
        if (normalizeValue(value) === 'unknown') return field === 'semester' ? 'Semester not specified' : 'Not specified';
        if (normalizeValue(value) === 'unsorted') return 'Other / unsorted';
        return value;
    }

    function paperYear(record) {
        const match = String(record.year || '').match(/\b(19|20)\d{2}\b/);
        return match ? Number(match[0]) : 0;
    }

    function renderPaperCard(record) {
        const url = String(record.url || '').trim();
        const download = /\.(pdf|zip|docx?|pptx?|xlsx?)(?:[?#]|$)/i.test(url);
        return `
            <article class="paper-record">
                <div class="paper-record-icon"><i class="fa-regular fa-file-pdf"></i></div>
                <div class="paper-record-main">
                    <h4>${escapeHtml(record.subject || record.title || 'Question paper')}</h4>
                    <div class="paper-meta">
                        ${record.subject_code ? `<span>${escapeHtml(record.subject_code)}</span>` : ''}
                        ${record.year ? `<span>${escapeHtml(record.year)}</span>` : ''}
                        ${record.semester && normalizeValue(record.semester) !== 'unknown' ? `<span>Semester ${escapeHtml(record.semester)}</span>` : ''}
                        ${record.paper_type ? `<span>${escapeHtml(record.paper_type)}</span>` : ''}
                        ${record.exam_date || record.date ? `<span>${escapeHtml(record.exam_date || record.date)}</span>` : ''}
                    </div>
                </div>
                <div class="paper-actions">
                    <a class="document-action" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Open <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                    ${download ? `<a class="download-action" href="${escapeHtml(url)}" download target="_blank" rel="noopener noreferrer" aria-label="Download ${escapeHtml(record.subject || 'paper')}"><i class="fa-solid fa-download"></i></a>` : ''}
                </div>
            </article>
        `;
    }

    function renderBranches(records) {
        const branches = paperOptions(records, 'branch');
        browser.innerHTML = `
            <div class="paper-step-head">
                <span class="step-number">01</span>
                <div>
                    <h3>Choose a branch</h3>
                    <p>${branches.length} branch${branches.length === 1 ? '' : 'es'} available</p>
                </div>
            </div>
            ${branches.length ? `
                <div class="paper-choice-grid">
                    ${branches.map(value => {
                        const count = records.filter(r => normalizeValue(r.branch) === normalizeValue(value)).length;
                        return `
                            <button class="paper-choice" type="button" data-paper-branch="${escapeHtml(value)}">
                                <span class="paper-choice-icon"><i class="fa-regular fa-folder-open"></i></span>
                                <strong>${escapeHtml(paperOptionLabel(value, 'branch'))}</strong>
                                <small>${count} papers <i class="fa-solid fa-arrow-right"></i></small>
                            </button>
                        `;
                    }).join('')}
                </div>
            ` : '<div class="empty-state"><i class="fa-regular fa-folder-open"></i><h3>No branches available</h3><p>No usable paper records were found.</p></div>'}
        `;
        browser.querySelectorAll('[data-paper-branch]').forEach(btn => {
            btn.addEventListener('click', () => renderBranchPapers(records, btn.dataset.paperBranch));
        });
    }

    function renderBranchPapers(records, branch) {
        const branchRecords = records.filter(r => normalizeValue(r.branch) === normalizeValue(branch));
        const renderList = items => items.length
            ? items.map(renderPaperCard).join('')
            : '<div class="empty-state"><i class="fa-regular fa-file-lines"></i><h3>No matching papers</h3><p>Try a different search term.</p></div>';

        browser.innerHTML = `
            <button class="step-back" id="paper-back" type="button" hidden><i class="fa-solid fa-arrow-left"></i> Branches</button>
            <div class="paper-step-head">
                <span class="step-number">02</span>
                <div>
                    <h3>${escapeHtml(paperOptionLabel(branch, 'branch'))}</h3>
                    <p>${branchRecords.length} paper${branchRecords.length === 1 ? '' : 's'} across available semesters and subjects</p>
                </div>
            </div>
            <div class="paper-toolbar">
                <label class="paper-search">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <span class="sr-only">Search papers</span>
                    <input id="paper-search-input" type="search" placeholder="Search papers, subjects, years" autocomplete="off">
                </label>
                <label class="sort-control">
                    Sort
                    <select id="paper-sort">
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                    </select>
                </label>
            </div>
            <div id="paper-list" class="paper-list">${renderList(branchRecords)}</div>
        `;

        document.getElementById('paper-back')?.addEventListener('click', () => renderBranches(records));
        const repaint = () => {
            const term = normalizeValue(document.getElementById('paper-search-input').value);
            const direction = document.getElementById('paper-sort').value === 'oldest' ? 1 : -1;
            const visible = branchRecords
                .filter(p => normalizeValue(`${p.title} ${p.subject} ${p.year} ${p.semester} ${p.paper_type}`).includes(term))
                .sort((a, b) => direction * (paperYear(a) - paperYear(b)) || String(a.url).localeCompare(String(b.url)));
            document.getElementById('paper-list').innerHTML = renderList(visible);
        };
        document.getElementById('paper-search-input')?.addEventListener('input', repaint);
        document.getElementById('paper-sort')?.addEventListener('change', repaint);
        window.scrollTo({top: 0, behavior: 'smooth'});
    }

    function load() {
        browser.innerHTML = '<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading paper collection…</p></div>';
        getPaperRecords()
            .then(records => renderBranches(records))
            .catch(error => {
                browser.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <h3>Papers unavailable</h3>
                        <p>${escapeHtml(error.message || 'Unable to load the paper collection.')}</p>
                        <button class="form-button" id="paper-retry" type="button">Try again <i class="fa-solid fa-rotate-right"></i></button>
                    </div>
                `;
                document.getElementById('paper-retry')?.addEventListener('click', load);
            });
    }

    load();
});
