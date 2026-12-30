document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, normalizeValue, initChrome} = window.DiplomaLearn;
    initChrome('curriculum');

    const content = document.getElementById('curriculum-content');
    const regMeta = {
        C26: {title: 'C-26 Scheme', desc: 'Latest 2026 curriculum (1st Year & AME)', badge: 'Latest'},
        C24: {title: 'C-24 Scheme', desc: '2024 curriculum (4th & 5th Sem)', badge: 'Active'},
        C21: {title: 'C-21 Scheme', desc: '2021 curriculum', badge: '2021'},
        C18: {title: 'C-18 Scheme', desc: '2018 curriculum', badge: '2018'},
        ER2020: {title: 'ER-2020', desc: 'Diploma in Pharmacy', badge: 'Pharmacy'},
    };
    const branchNames = {CSE: 'Computer Science and Engineering', CE: 'Civil Engineering', MN: 'Mining Engineering', ME: 'Mechanical Engineering', EEE: 'Electrical and Electronics Engineering'};
    const officialArchivePage = 'https://www.sbtet.telangana.gov.in/index.html#!/index/ViewSyllabus';
    const officialArchives = {
        C24: {
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/AA.zip'},AI:{label:'AI — Artificial Intelligence And Machine Learning',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/AI.zip'},AU:{label:'AU — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/AU.zip'},BM:{label:'BM — Biomedical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/BM.zip'},CCB:{label:'CCB — Cloud Computing And Big Data',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CCB.zip'},CCP:{label:'CCP — Commercial And Computer Practice',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CCP.zip'},CE:{label:'CE — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CH.zip'},CPS:{label:'CPS — Cyber Physical Systems And Security',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CPS.zip'},CS:{label:'CS — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/CS.zip'},EC:{label:'EC — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EC.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EI.zip'},ES:{label:'ES — Embedded Systems',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/ES.zip'},EV:{label:'EV — Electronics And Video Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/EV.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/HS.zip'},LF:{label:'LF — Leather And Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/LF.zip'},LG:{label:'LG — Leather Goods & Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/LG.zip'},ME:{label:'ME — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/ME.zip'},MN:{label:'MN — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/MN.zip'},MT:{label:'MT — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/MT.zip'},PK:{label:'PK — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/PK.zip'},PT:{label:'PT — Printing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/PT.zip'},TT:{label:'TT — Textile Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C24/TT.zip'}
        },
        C26: {
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AA.zip'},AIML:{label:'AIML — Artificial Intelligence And Machine Learning',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AIML.zip'},AU:{label:'AU — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AU.zip'},BM:{label:'BM — Biomedical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_BM.zip'},CCB:{label:'CCB — Cloud Computing And Big Data',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CCB.zip'},CE:{label:'CE — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CH.zip'},CPS:{label:'CPS — Cyber Physical Systems And Security',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CPS.zip'},CSE:{label:'CSE — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CSE.zip'},ECE:{label:'ECE — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ECE.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_EE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_EI.zip'},ES:{label:'ES — Embedded Systems',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ES.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_HS.zip'},LF:{label:'LF — Leather And Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_LF.zip'},LG:{label:'LG — Leather Goods & Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_LG.zip'},ME:{label:'ME — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ME.zip'},MN:{label:'MN — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_MN.zip'},MT:{label:'MT — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_MT.zip'},PK:{label:'PK — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_PK.zip'},TF:{label:'TF — Diploma in Textile and Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_TF.zip'},AME:{label:'AME — Diploma in Aircraft Maintenance Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AME.zip'},AMT:{label:'AMT — Diploma in Advanced Manufacturing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AMT.zip'},AR:{label:'AR — Diploma in Automation and Robotics',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_AR.zip'},BT:{label:'BT — Diploma in Bio-Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_BT.zip'},CBM:{label:'CBM — Diploma in Computer Applications and Business Management',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CBM.zip'},CBS:{label:'CBS — Diploma in Civil Engineering (Building Services Engineering)',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CBS.zip'},CRV:{label:'CRV — Diploma in Civil Engineering, Real Estate and Valuation',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CRV.zip'},CTM:{label:'CTM — Diploma in Construction Technology and Management',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_CTM.zip'},EEV:{label:'EEV — Diploma in Electrical Engineering and Electric Vehicle Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_EEV.zip'},ID:{label:'ID — Diploma in Interior Design',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_ID.zip'},LD:{label:'LD — Diploma in Landscape Design',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_LD.zip'},MEE:{label:'MEE — Diploma in Multimedia and Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_MEE.zip'},PDA:{label:'PDA — Diploma in Printing and Data Analytics',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_PDA.zip'},SCT:{label:'SCT — Diploma in Semiconductor Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C26/C26_SCT.zip'}
        },
        ER2020: {
            PH:{label:'PH — Pharmacy',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/ER2020/ER-2020.zip'}
        },
        C21: {
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_AA.zip'},AI:{label:'AI — Artificial Intelligence And Machine Learning',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_AI.zip'},AU:{label:'AU — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_AU.zip'},BM:{label:'BM — Biomedical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_BM.zip'},CCB:{label:'CCB — Cloud Computing And Big Data',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CCB.zip'},CCP:{label:'CCP — Commercial And Computer Practice',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CCP.zip'},CE:{label:'CE — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CH.zip'},CPS:{label:'CPS — Cyber Physical Systems And Security',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CPS.zip'},CS:{label:'CS — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_CS.zip'},EC:{label:'EC — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EC.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EI.zip'},ES:{label:'ES — Embedded Systems',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_ES.zip'},EV:{label:'EV — Electronics And Video Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_EV.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_HS.zip'},LF:{label:'LF — Leather And Fashion Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_LF.zip'},LG:{label:'LG — Leather Goods & Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_LG.zip'},ME:{label:'ME — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_ME.zip'},MN:{label:'MN — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_MN.zip'},MT:{label:'MT — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_MT.zip'},PK:{label:'PK — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_PK.zip'},PT:{label:'PT — Printing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_PT.zip'},TT:{label:'TT — Textile Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C21/C21_TT.zip'}
        },
        C18: {
            AA:{label:'AA — Architectural Assistantship',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DAA.zip'},A:{label:'A — Automobile Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DAE.zip'},CCP:{label:'CCP — Commercial And Computer Practice',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCCP.zip'},C:{label:'C — Civil Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCE.zip'},CH:{label:'CH — Chemical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCH.zip'},CM:{label:'CM — Computer Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DCME.zip'},EC:{label:'EC — Electronics & Communication Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DECE.zip'},EE:{label:'EE — Electrical And Electronics Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DEEE.zip'},EI:{label:'EI — Electronics And Instrumentation Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DEIE.zip'},FW:{label:'FW — Footwear Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DFWT.zip'},GT:{label:'GT — Garment Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DGT.zip'},HMCT:{label:'HMCT — Hotel Management & Catering Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DHMCT.zip'},HS:{label:'HS — Home Science',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DHS.zip'},LT:{label:'LT — Leather Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DLT.zip'},M:{label:'M — Mechanical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DME.zip'},MET:{label:'MET — Metallurgical Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DMET.zip'},MNG:{label:'MNG — Mining Engineering',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DMNG.zip'},PKG:{label:'PKG — Packaging Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DPKG.zip'},PT:{label:'PT — Printing Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DPT.zip'},TT:{label:'TT — Textile Technology',url:'https://www.sbtet.telangana.gov.in/Downloads/Syllabus/C18/C18_DTT.zip'}
        }
    };

    const cache = {records: null, promise: null, fresh: false, client: null};
    const viewState = {view: 'regulations', regulation: null, branch: null};

    function loadStored() {
        if (cache.records) return cache.records;
        try {
            const stored = JSON.parse(localStorage.getItem('paperdesk-curriculum') || 'null');
            if (Array.isArray(stored)) { cache.records = stored; return stored; }
        } catch {}
        return [];
    }

    function signature(records) {
        return (records || []).map(r => `${r.id ?? ''}|${r.regulation ?? ''}|${r.branch ?? ''}|${r.title ?? ''}|${r.file_url ?? ''}`).join(';;');
    }

    function fetchFresh() {
        if (cache.fresh && cache.records) return Promise.resolve(cache.records);
        if (cache.promise) return cache.promise;
        const cfg = window.SUPABASE_CONFIG || {};
        if (!cfg.url || !cfg.key || !window.supabase?.createClient) return Promise.resolve(cache.records || []);
        const client = cache.client || (cache.client = window.supabase.createClient(cfg.url, cfg.key));
        const query = client.from('curriculum').select('id,regulation,branch,title,file_url,created_at').order('created_at', {ascending: false});
        const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Curriculum request timed out.')), 10000));
        cache.promise = Promise.race([query, timeout]).then(({data, error}) => {
            if (error) throw error;
            cache.records = data || [];
            cache.fresh = true;
            try { localStorage.setItem('paperdesk-curriculum', JSON.stringify(cache.records)); } catch {}
            return cache.records;
        }).finally(() => { cache.promise = null; });
        return cache.promise;
    }

    function renderRegulations(records) {
        viewState.view = 'regulations';
        viewState.regulation = null;
        viewState.branch = null;
        const order = ['C26', 'C24', 'C21', 'C18', 'ER2020'];
        const values = [...new Set([...records.map(r => r.regulation).filter(Boolean), ...Object.keys(officialArchives)])]
            .sort((a, b) => {
                const ia = order.indexOf(a.toUpperCase());
                const ib = order.indexOf(b.toUpperCase());
                return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
            });
        content.innerHTML = `
            <div class="tt-step-bar">
                <span class="step-pill active">1. Scheme</span>
                <span class="step-pill">2. Branch</span>
                <span class="step-pill">3. Syllabus</span>
            </div>
            <div class="selection-step">
                <span class="step-number">01</span>
                <div><h2>Choose your scheme</h2><p>Pick your regulation first.</p></div>
            </div>
            <div class="tt-option-grid">
                ${values.map(v => {
                    const m = regMeta[v.toUpperCase()] || {title: v, desc: 'Diploma curriculum', badge: v};
                    return `
                        <button class="tt-option-card opt-indigo" type="button" data-regulation="${escapeHtml(v)}">
                            <div class="tt-option-icon"><i class="fa-solid fa-layer-group"></i></div>
                            <div class="tt-option-body">
                                <strong>${escapeHtml(m.title)}</strong>
                                <span>${escapeHtml(m.desc)}</span>
                                <small>${escapeHtml(m.badge)}</small>
                            </div>
                            <i class="fa-solid fa-chevron-right tt-option-arrow"></i>
                        </button>
                    `;
                }).join('')}
            </div>
        `;
        content.querySelectorAll('[data-regulation]').forEach(btn => {
            btn.addEventListener('click', () => {
                renderBranches(cache.records || records, btn.dataset.regulation);
                window.scrollTo({top: 0, behavior: 'smooth'});
            });
        });
    }

    function renderBranches(records, regulation) {
        viewState.view = 'branches';
        viewState.regulation = regulation;
        viewState.branch = null;
        const regKey = normalizeValue(regulation);
        const dbBranches = records
            .filter(r => normalizeValue(r.regulation) === regKey && String(r.branch || '').trim() && !(regKey === 'c24' && ['cse', 'eee'].includes(normalizeValue(r.branch))))
            .map(r => [normalizeValue(r.branch), String(r.branch).trim()]);
        const officialSet = officialArchives[regKey.toUpperCase()] || {};
        const officialBranches = Object.keys(officialSet).map(c => [normalizeValue(c), c]);
        const values = [...new Map([...dbBranches, ...officialBranches]).values()].sort((a, b) => a.localeCompare(b));
        content.innerHTML = `
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="curr-step1"><i class="fa-solid fa-check"></i> ${escapeHtml(regulation)}</button>
                <span class="step-pill active">2. Branch</span>
                <span class="step-pill">3. Syllabus</span>
            </div>
            <div class="selection-step" style="margin-bottom:14px;">
                <span class="step-number">02</span>
                <div><h2>Choose your branch</h2><p>${escapeHtml(regulation)} curriculum</p></div>
            </div>
            <label class="paper-search" style="margin-bottom:14px;display:flex;">
                <i class="fa-solid fa-magnifying-glass"></i>
                <span class="sr-only">Search branch</span>
                <input id="curr-branch-search" type="search" placeholder="Search branch (e.g. CSE, Civil, Mech)" autocomplete="off">
            </label>
            <div class="tt-branch-grid" id="curr-branch-grid"></div>
        `;
        document.getElementById('curr-step1')?.addEventListener('click', () => renderRegulations(cache.records || records));

        const paint = (term = '') => {
            const q = normalizeValue(term);
            const grid = document.getElementById('curr-branch-grid');
            const list = values.filter(v => {
                const full = officialSet[v] ? officialSet[v].label.split(' — ')[1] : (branchNames[v] || 'Engineering branch');
                return !q || normalizeValue(`${v} ${full}`).includes(q);
            });
            grid.innerHTML = list.length ? list.map(v => {
                const full = officialSet[v] ? officialSet[v].label.split(' — ')[1] : (branchNames[v] || 'Engineering branch');
                return `
                    <button class="tt-branch-btn" type="button" data-branch="${escapeHtml(v)}">
                        <span class="tt-branch-code">${escapeHtml(v)}</span>
                        <strong>${escapeHtml(full)}</strong>
                        <i class="fa-solid fa-chevron-right"></i>
                    </button>
                `;
            }).join('') : '<div class="empty-state"><i class="fa-regular fa-folder-open"></i><h3>No branch found</h3><p>Try a different keyword.</p></div>';
            grid.querySelectorAll('[data-branch]').forEach(btn => {
                btn.addEventListener('click', () => {
                    renderDocuments(cache.records || records, regulation, btn.dataset.branch);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                });
            });
        };

        document.getElementById('curr-branch-search')?.addEventListener('input', e => paint(e.target.value));
        paint();
    }

    function renderDocuments(allRecords, regulation, branch) {
        viewState.view = 'documents';
        viewState.regulation = regulation;
        viewState.branch = branch;
        const branchRecords = allRecords.filter(r => normalizeValue(r.regulation) === normalizeValue(regulation) && normalizeValue(r.branch) === normalizeValue(branch));
        const subtitle = `${escapeHtml(regulation)} · ${escapeHtml(branch)}`;
        const officialArchive = (officialArchives[normalizeValue(regulation).toUpperCase()] || {})[branch] || null;
        const dbDocs = normalizeValue(regulation) === 'c24' ? '' : branchRecords.map(r => {
            const url = String(r.file_url || '').trim();
            const valid = /^https?:\/\//i.test(url);
            return `
                <article class="document-card">
                    <i class="fa-regular fa-file-pdf"></i>
                    <div><h3>${escapeHtml(r.title || 'Curriculum document')}</h3><p>${subtitle}</p></div>
                    ${valid ? `<a class="document-action" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Open PDF <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : '<span class="invalid-url">Link unavailable</span>'}
                </article>
            `;
        }).join('');
        const officialDoc = officialArchive ? `
            <article class="document-card">
                <i class="fa-solid fa-file-zipper"></i>
                <div><h3>${escapeHtml(officialArchive.label)}</h3><p>${subtitle} · Official SBTET ZIP archive</p></div>
                <a class="document-action" href="${officialArchive.url}" target="_blank" rel="noopener noreferrer">Open Archive <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </article>
        ` : `
            <article class="document-card">
                <i class="fa-solid fa-building-columns"></i>
                <div><h3>Official SBTET syllabus source</h3><p>${subtitle} · Official source page</p></div>
                <a class="document-action" href="${officialArchivePage}" target="_blank" rel="noopener noreferrer">Open Source <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </article>
        `;
        content.innerHTML = `
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="curr-step1"><i class="fa-solid fa-check"></i> ${escapeHtml(regulation)}</button>
                <button class="step-pill done" type="button" id="curr-step2"><i class="fa-solid fa-check"></i> ${escapeHtml(branch)}</button>
                <span class="step-pill active">3. Syllabus</span>
            </div>
            <div class="selection-step">
                <span class="step-number">03</span>
                <div><h2>Curriculum documents</h2><p>${subtitle}</p></div>
            </div>
            <div class="document-grid">${dbDocs}${officialDoc}</div>
        `;
        document.getElementById('curr-step1')?.addEventListener('click', () => renderRegulations(cache.records || allRecords));
        document.getElementById('curr-step2')?.addEventListener('click', () => renderBranches(cache.records || allRecords, regulation));
    }

    const initial = loadStored();
    const initialSig = signature(initial);
    renderRegulations(initial);

    fetchFresh().then(records => {
        if (signature(records) === initialSig) return;
        if (viewState.view === 'documents' && viewState.regulation && viewState.branch) {
            renderDocuments(records, viewState.regulation, viewState.branch);
        } else if (viewState.view === 'branches' && viewState.regulation) {
            renderBranches(records, viewState.regulation);
        } else {
            renderRegulations(records);
        }
    }).catch(error => {
        console.warn('[Curriculum] Background refresh failed; showing cached/official archives', error);
    });
});
