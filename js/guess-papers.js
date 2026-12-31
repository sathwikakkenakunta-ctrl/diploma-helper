document.addEventListener('DOMContentLoaded', () => {
    const {escapeHtml, initChrome} = window.DiplomaLearn;
    initChrome('guess-papers');

    const root = document.getElementById('guess-papers-root');

    const CATEGORIES = [
        {
            id: 'important-questions',
            label: 'Important Questions',
            code: 'IMP',
            icon: 'fa-solid fa-star',
            tone: 'pastel-butter',
            meta: 'C-26 · C-24',
            badge: 'Live',
        },
        {
            id: 'guess-papers',
            label: 'Guess Papers',
            code: 'GUESS',
            icon: 'fa-solid fa-file-lines',
            tone: 'pastel-peach',
            meta: 'C-26 · C-24',
            badge: 'Soon',
        },
    ];

    const SCHEMES = [
        {
            id: 'c26',
            label: 'C-26 Scheme',
            code: 'C-26',
            icon: 'fa-solid fa-layer-group',
            tone: 'pastel-lavender',
            meta: 'Mid-II',
        },
        {
            id: 'c24',
            label: 'C-24 Scheme',
            code: 'C-24',
            icon: 'fa-solid fa-graduation-cap',
            tone: 'pastel-sky',
            meta: 'Coming soon',
        },
    ];

    const state = {
        data: null,
        categoryId: null,
        schemeId: null,
        subjectId: null,
        lightboxIndex: -1,
    };

    function activeCategory() {
        return CATEGORIES.find(c => c.id === state.categoryId) || null;
    }

    function activeScheme() {
        return SCHEMES.find(s => s.id === state.schemeId) || null;
    }

    function subjectsForCurrentSelection() {
        // Currently C-26 Mid-II important questions are live under Important Questions -> C-26
        if (state.categoryId === 'important-questions' && state.schemeId === 'c26') {
            return state.data?.subjects || [];
        }
        return [];
    }

    function activeSubject() {
        return subjectsForCurrentSelection().find(s => s.id === state.subjectId) || null;
    }

    function ensureLightbox() {
        let lb = document.getElementById('iq-lightbox');
        if (lb) return lb;
        lb = document.createElement('div');
        lb.id = 'iq-lightbox';
        lb.className = 'iq-lightbox';
        lb.hidden = true;
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.setAttribute('aria-label', 'Question paper fullscreen preview');
        lb.innerHTML = `
            <div class="iq-lb-top">
                <span class="iq-lb-title" id="iq-lb-title"></span>
                <button class="iq-lb-close" id="iq-lb-close" type="button" aria-label="Close preview">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="iq-lb-stage" id="iq-lb-stage">
                <img id="iq-lb-img" alt="Question paper page">
            </div>
            <div class="iq-lb-nav" id="iq-lb-nav">
                <button class="iq-lb-btn" id="iq-lb-prev" type="button"><i class="fa-solid fa-chevron-left"></i> Prev</button>
                <span class="iq-lb-counter" id="iq-lb-counter"></span>
                <button class="iq-lb-btn" id="iq-lb-next" type="button">Next <i class="fa-solid fa-chevron-right"></i></button>
            </div>
        `;
        document.body.appendChild(lb);

        document.getElementById('iq-lb-close').addEventListener('click', closeLightbox);
        document.getElementById('iq-lb-prev').addEventListener('click', () => stepLightbox(-1));
        document.getElementById('iq-lb-next').addEventListener('click', () => stepLightbox(1));
        lb.addEventListener('click', e => {
            if (e.target === lb || e.target.id === 'iq-lb-stage') closeLightbox();
        });
        document.addEventListener('keydown', e => {
            if (lb.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') stepLightbox(-1);
            if (e.key === 'ArrowRight') stepLightbox(1);
        });
        return lb;
    }

    function openLightbox(index) {
        const subject = activeSubject();
        if (!subject || !subject.pages.length) return;
        state.lightboxIndex = index;
        const lb = ensureLightbox();
        updateLightbox();
        lb.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        const lb = document.getElementById('iq-lightbox');
        if (!lb) return;
        lb.hidden = true;
        document.body.style.overflow = '';
    }

    function stepLightbox(delta) {
        const subject = activeSubject();
        if (!subject || !subject.pages.length) return;
        const len = subject.pages.length;
        state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
        updateLightbox();
    }

    function updateLightbox() {
        const subject = activeSubject();
        if (!subject) return;
        const page = subject.pages[state.lightboxIndex];
        if (!page) return;
        document.getElementById('iq-lb-title').textContent = `${subject.name} · ${page.label}`;
        const img = document.getElementById('iq-lb-img');
        img.src = page.src;
        img.alt = `${subject.name} important questions - ${page.label}`;
        document.getElementById('iq-lb-counter').textContent = `${state.lightboxIndex + 1} / ${subject.pages.length}`;
        const nav = document.getElementById('iq-lb-nav');
        nav.style.display = subject.pages.length > 1 ? 'flex' : 'none';
    }

    function renderCategories() {
        state.categoryId = null;
        state.schemeId = null;
        state.subjectId = null;

        root.innerHTML = `
            <div class="tt-step-bar">
                <span class="step-pill active">1. Category</span>
                <span class="step-pill">2. Scheme</span>
                <span class="step-pill">3. Papers</span>
            </div>
            <div class="selection-step" style="margin-bottom:14px;">
                <span class="step-number">01</span>
                <div>
                    <h2>Choose an option</h2>
                    <p>Select Important Questions or Guess Papers.</p>
                </div>
            </div>
            <div class="iq-subject-grid">
                ${CATEGORIES.map(c => `
                    <button class="resource-card ${escapeHtml(c.tone)} iq-subject-card" type="button" data-category="${escapeHtml(c.id)}">
                        <div class="card-top">
                            <span class="card-cat">
                                <span class="card-cat-icon"><i class="${escapeHtml(c.icon)}"></i></span>
                                <span class="card-cat-text">${escapeHtml(c.code)}</span>
                            </span>
                            <span class="card-pill">${escapeHtml(c.badge)}</span>
                        </div>
                        <div class="card-title">${escapeHtml(c.label)}</div>
                        <div class="card-meta">${escapeHtml(c.meta)}</div>
                    </button>
                `).join('')}
            </div>
        `;

        root.querySelectorAll('[data-category]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.categoryId = btn.dataset.category;
                renderSchemes();
                window.scrollTo({top: 0, behavior: 'smooth'});
            });
        });
    }

    function renderSchemes() {
        const cat = activeCategory();
        if (!cat) {
            renderCategories();
            return;
        }
        state.schemeId = null;
        state.subjectId = null;

        root.innerHTML = `
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="iq-back-categories"><i class="fa-solid fa-check"></i> ${escapeHtml(cat.label)}</button>
                <span class="step-pill active">2. Scheme</span>
                <span class="step-pill">3. Papers</span>
            </div>
            <div class="selection-step" style="margin-bottom:14px;">
                <span class="step-number">02</span>
                <div>
                    <h2>Choose a scheme</h2>
                    <p>${escapeHtml(cat.label)} — select C-26 or C-24.</p>
                </div>
            </div>
            <div class="iq-subject-grid">
                ${SCHEMES.map(s => {
                    const isLive = cat.id === 'important-questions' && s.id === 'c26' && (state.data?.subjects?.length || 0) > 0;
                    const countText = isLive ? `${state.data.subjects.length} subjects` : 'Soon';
                    return `
                        <button class="resource-card ${escapeHtml(s.tone)} iq-subject-card" type="button" data-scheme="${escapeHtml(s.id)}">
                            <div class="card-top">
                                <span class="card-cat">
                                    <span class="card-cat-icon"><i class="${escapeHtml(s.icon)}"></i></span>
                                    <span class="card-cat-text">${escapeHtml(s.code)}</span>
                                </span>
                                <span class="card-pill">${escapeHtml(countText)}</span>
                            </div>
                            <div class="card-title">${escapeHtml(s.label)}</div>
                            <div class="card-meta">${isLive ? 'Mid-II · Live' : 'Uploading soon'}</div>
                        </button>
                    `;
                }).join('')}
            </div>
        `;

        document.getElementById('iq-back-categories')?.addEventListener('click', () => {
            renderCategories();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        root.querySelectorAll('[data-scheme]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.schemeId = btn.dataset.scheme;
                renderSubjects();
                window.scrollTo({top: 0, behavior: 'smooth'});
            });
        });
    }

    function renderSubjects() {
        const cat = activeCategory();
        const scheme = activeScheme();
        if (!cat || !scheme) {
            renderCategories();
            return;
        }
        state.subjectId = null;
        const subjects = subjectsForCurrentSelection();

        root.innerHTML = `
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="iq-back-categories"><i class="fa-solid fa-check"></i> ${escapeHtml(cat.label)}</button>
                <button class="step-pill done" type="button" id="iq-back-schemes"><i class="fa-solid fa-check"></i> ${escapeHtml(scheme.code)}</button>
                <span class="step-pill active">3. Subjects</span>
            </div>
            ${subjects.length ? `
                <div class="selection-step" style="margin-bottom:14px;">
                    <span class="step-number">03</span>
                    <div>
                        <h2>Choose a subject</h2>
                        <p>${escapeHtml(scheme.code)} · Mid-II ${escapeHtml(cat.label)}</p>
                    </div>
                </div>
                <div class="iq-subject-grid">
                    ${subjects.map(s => {
                        const count = s.pages.length;
                        return `
                            <button class="resource-card ${escapeHtml(s.tone)} iq-subject-card" type="button" data-subject="${escapeHtml(s.id)}">
                                <div class="card-top">
                                    <span class="card-cat">
                                        <span class="card-cat-icon"><i class="${escapeHtml(s.icon)}"></i></span>
                                        <span class="card-cat-text">${escapeHtml(s.code)}</span>
                                    </span>
                                    <span class="card-pill">${count ? `${count} page${count === 1 ? '' : 's'}` : 'Soon'}</span>
                                </div>
                                <div class="card-title">${escapeHtml(s.name)}</div>
                                <div class="card-meta">${count ? 'View directly' : 'Uploading soon'}</div>
                            </button>
                        `;
                    }).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <i class="fa-regular fa-images"></i>
                    <h3>Uploading soon</h3>
                    <p>${escapeHtml(scheme.label)} ${escapeHtml(cat.label)} will be added here soon.</p>
                    <button class="form-button" id="iq-empty-back" type="button"><i class="fa-solid fa-arrow-left"></i> Choose another scheme</button>
                </div>
            `}
        `;

        document.getElementById('iq-back-categories')?.addEventListener('click', () => {
            renderCategories();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        document.getElementById('iq-back-schemes')?.addEventListener('click', () => {
            renderSchemes();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        document.getElementById('iq-empty-back')?.addEventListener('click', () => {
            renderSchemes();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        root.querySelectorAll('[data-subject]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.subjectId = btn.dataset.subject;
                renderSubjectPages();
                window.scrollTo({top: 0, behavior: 'smooth'});
            });
        });
    }

    function renderSubjectPages() {
        const cat = activeCategory();
        const scheme = activeScheme();
        const subject = activeSubject();
        if (!cat || !scheme || !subject) {
            renderSubjects();
            return;
        }
        root.innerHTML = `
            <div class="tt-step-bar">
                <button class="step-pill done" type="button" id="iq-back-categories"><i class="fa-solid fa-check"></i> ${escapeHtml(cat.label)}</button>
                <button class="step-pill done" type="button" id="iq-back-schemes"><i class="fa-solid fa-check"></i> ${escapeHtml(scheme.code)}</button>
                <button class="step-pill done" type="button" id="iq-back-subjects"><i class="fa-solid fa-check"></i> ${escapeHtml(subject.name)}</button>
            </div>
            <div class="tt-selected-card">
                <div>
                    <span class="tt-branch-code">${escapeHtml(scheme.code)} · Mid-II · ${escapeHtml(subject.code)}</span>
                    <h2>${escapeHtml(subject.name)}</h2>
                    <p>${subject.pages.length ? `${subject.pages.length} page${subject.pages.length === 1 ? '' : 's'} · Tap any page to view fullscreen` : 'Important question papers will be added soon.'}</p>
                </div>
                <button class="tt-change-btn" type="button" id="iq-change-btn">
                    <i class="fa-solid fa-repeat"></i> Change
                </button>
            </div>
            ${subject.pages.length ? `
                <div class="iq-pages">
                    ${subject.pages.map((p, idx) => `
                        <figure class="iq-page-card" data-page-idx="${idx}">
                            <figcaption class="iq-page-head">
                                <span><i class="fa-regular fa-image"></i> ${escapeHtml(p.label)} of ${subject.pages.length}</span>
                                <button class="iq-zoom-btn" type="button" data-zoom-idx="${idx}" aria-label="Zoom ${escapeHtml(p.label)}">
                                    <i class="fa-solid fa-expand"></i> Fullscreen
                                </button>
                            </figcaption>
                            <div class="iq-page-frame">
                                <img src="${escapeHtml(p.src)}" alt="${escapeHtml(subject.name)} important questions ${escapeHtml(p.label)}" loading="lazy" data-zoom-idx="${idx}">
                            </div>
                        </figure>
                    `).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <i class="fa-regular fa-images"></i>
                    <h3>Uploading soon</h3>
                    <p>Important question paper photos for ${escapeHtml(subject.name)} haven't been added yet.</p>
                </div>
            `}
        `;

        document.getElementById('iq-back-categories')?.addEventListener('click', () => {
            renderCategories();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        document.getElementById('iq-back-schemes')?.addEventListener('click', () => {
            renderSchemes();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        document.getElementById('iq-back-subjects')?.addEventListener('click', () => {
            renderSubjects();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        document.getElementById('iq-change-btn')?.addEventListener('click', () => {
            renderSubjects();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        root.querySelectorAll('[data-zoom-idx]').forEach(el => {
            el.addEventListener('click', () => openLightbox(Number(el.dataset.zoomIdx)));
        });
    }

    function load() {
        root.innerHTML = '<div class="loading-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading papers…</p></div>';
        fetch('./data/important-questions.json', {cache: 'no-store'})
            .then(r => {
                if (!r.ok) throw new Error(`Could not load important questions (HTTP ${r.status}).`);
                return r.json();
            })
            .then(data => {
                state.data = data;
                renderCategories();
            })
            .catch(err => {
                root.innerHTML = `
                    <div class="state-card">
                        <div class="soon-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
                        <h1>Unavailable</h1>
                        <p>${escapeHtml(err.message || 'Please try again.')}</p>
                        <button class="form-button" id="iq-retry" type="button">Try again</button>
                    </div>
                `;
                document.getElementById('iq-retry')?.addEventListener('click', load);
            });
    }

    load();
});
