// ============================================================
// study-category.js — collection detail page (available only)
// ============================================================
(function () {
  'use strict';

  var OST = window.OST_STUDY;
  var UI = window.OST_STUDY_UI;
  var el = UI.el;

  var root = document.getElementById('category-root');
  if (!OST || !root) return;

  var params = new URLSearchParams(window.location.search);
  var categoryId = params.get('category');
  var cat = categoryId ? OST.getCategory(categoryId) : null;
  var resourceMap = {};
  var sizeCache = {};

  // ── Guard states ─────────────────────────────────────────
  // Unknown collection: friendly not-found state, no empty shell.
  if (!cat) {
    document.title = 'Collection Not Found — Study Materials | Open Source Tech';
    var openNow = OST.getAvailableCategories();
    root.appendChild(el('section', { class: 'sm-state' }, [
      el('p', { class: 'sm-eyebrow' }, 'Study Materials'),
      el('h1', { class: 'sm-state-title' }, 'Collection Not Found'),
      el('p', { class: 'sm-state-text' }, 'The study collection you are looking for does not exist. Head back to Study Materials to browse the collections that are open today.'),
      categoryId
        ? el('p', { class: 'sm-state-text' }, 'Requested collection: ' + categoryId)
        : null,
      el('div', { class: 'sm-chips', role: 'group', 'aria-label': 'Collections open now' }, openNow.map(function (item) {
        return el('a', { class: 'sm-chip', href: 'category.html?category=' + encodeURIComponent(item.id) }, item.title);
      })),
      el('a', { class: 'sm-btn sm-btn--primary', href: '../study-materials.html' }, [
        el('span', { class: 'sm-btn-icon', 'aria-hidden': 'true', html: UI.icon('arrow') }),
        'Browse Study Materials'
      ])
    ]));
    return;
  }

  // Coming Soon collection opened directly by URL: never render topics,
  // resources or any empty sections — only a clear placeholder notice.
  if (!OST.isAvailable(cat)) {
    document.title = cat.title + ' — Coming Soon | Open Source Tech';
    root.appendChild(el('section', { class: 'sm-state sm-state--soon' }, [
      el('span', { class: 'sm-state-icon', 'aria-hidden': 'true', html: UI.icon(cat.icon) }),
      el('span', { class: 'sm-badge sm-badge--soon' }, 'Coming Soon'),
      el('h1', { class: 'sm-state-title' }, cat.title),
      el('p', { class: 'sm-state-text' }, cat.description + ' This collection is being prepared and is not available yet. Coding Notes and B.Tech Notes are open now.'),
      el('a', { class: 'sm-btn sm-btn--primary', href: '../study-materials.html' }, [
        el('span', { class: 'sm-btn-icon', 'aria-hidden': 'true', html: UI.icon('arrow') }),
        'Explore Available Collections'
      ])
    ]));
    return;
  }

  // ── Collection page ──────────────────────────────────────
  var resources = Array.isArray(cat.resources) ? cat.resources : [];
  var topics = Array.isArray(cat.topics) ? cat.topics : [];
  resources.forEach(function (r) { resourceMap[r.id] = r; });

  document.title = cat.title + ' — Study Materials | Open Source Tech';
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', cat.description);

  var state = { query: '', topic: 'all' };

  function checkItem(text, className) {
    return el('li', { class: className || null }, [
      el('span', { class: 'sm-check-icon', 'aria-hidden': 'true', html: UI.icon('check') }),
      el('span', null, text)
    ]);
  }

  function metaItem(label, value) {
    return el('div', { class: 'sm-cat-meta-item' }, [
      el('dt', null, label),
      el('dd', null, value)
    ]);
  }

  var crumbs = el('nav', { class: 'sm-crumbs', 'aria-label': 'Breadcrumb' }, [
    el('a', { href: '../study-materials.html' }, 'Study Materials'),
    el('span', { class: 'sm-crumb-sep', 'aria-hidden': 'true', html: UI.icon('arrow') }),
    el('span', { 'aria-current': 'page' }, cat.title)
  ]);

  var hero = el('header', { class: 'sm-cat-hero' }, [
    el('div', { class: 'sm-cat-head' }, [
      el('span', { class: 'sm-cat-icon', 'aria-hidden': 'true', html: UI.icon(cat.icon) }),
      el('div', { class: 'sm-cat-heading' }, [
        el('p', { class: 'sm-eyebrow' }, 'Collection'),
        el('h1', { class: 'sm-cat-title' }, cat.title),
        el('p', { class: 'sm-cat-desc' }, cat.description)
      ])
    ]),
    el('div', { class: 'sm-cat-body' }, [
      el('ul', { class: 'sm-cat-highlights', 'aria-label': 'What is covered' }, (cat.highlights || []).map(function (item) {
        return checkItem(item);
      })),
      el('dl', { class: 'sm-cat-meta' }, [
        metaItem(UI.plural(resources.length, 'resource'), 'Available now'),
        metaItem(UI.plural(topics.length, 'topic'), 'To explore'),
        metaItem('Updated', cat.updated || 'Recently')
      ])
    ])
  ]);

  // ── Resources toolbar ────────────────────────────────────
  var searchInput = el('input', {
    id: 'res-search',
    type: 'search',
    placeholder: 'Search notes, topics or keywords...',
    autocomplete: 'off',
    spellcheck: 'false'
  });

  var searchWrap = el('div', { class: 'sm-search' }, [
    el('span', { class: 'sm-search-icon', 'aria-hidden': 'true', html: UI.icon('search') }),
    el('label', { class: 'sm-sr', for: 'res-search' }, 'Search resources in ' + cat.title),
    searchInput
  ]);

  var countEl = el('p', { class: 'sm-results', id: 'res-count', role: 'status', 'aria-live': 'polite' });
  var clearBtn = el('button', { class: 'sm-clear', id: 'res-clear', type: 'button', hidden: true }, 'Clear filters');
  var resultsBar = el('div', { class: 'sm-results-bar' }, [countEl, clearBtn]);

  var chipsWrap = el('div', { class: 'sm-chips', role: 'group', 'aria-label': 'Filter by topic' });
  var chipButtons = [];

  function addChip(value, label) {
    var btn = el('button', {
      type: 'button',
      class: 'sm-chip' + (value === 'all' ? ' is-active' : ''),
      'aria-pressed': value === 'all' ? 'true' : 'false',
      dataset: { topic: value }
    }, label);
    btn.addEventListener('click', function () {
      state.topic = value;
      chipButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderResources();
    });
    chipButtons.push(btn);
    chipsWrap.appendChild(btn);
  }
  addChip('all', 'All topics');
  topics.forEach(function (topic) { addChip(topic, topic); });

  var listEl = el('div', { class: 'sm-res-list-wrap', id: 'resource-list' });
  var emptyEl = el('div', { class: 'sm-empty', id: 'res-empty', hidden: true }, [
    el('div', { class: 'sm-empty-icon', 'aria-hidden': 'true', html: UI.icon('search') }),
    el('h3', { class: 'sm-empty-title' }, 'No resources found'),
    el('p', { class: 'sm-empty-text' }, 'No notes match your current search or topic filter. Try a different keyword or clear the filters.'),
    el('button', { class: 'sm-btn sm-btn--ghost', id: 'res-empty-clear', type: 'button' }, 'Reset filters')
  ]);

  var resourcesSection = el('section', { class: 'sm-resources', 'aria-labelledby': 'res-heading' }, [
    el('div', { class: 'sm-section-head' }, [
      el('div', null, [
        el('p', { class: 'sm-eyebrow' }, 'Resources'),
        el('h2', { class: 'sm-section-title', id: 'res-heading' }, 'Notes & Guides')
      ]),
      el('p', { class: 'sm-section-note' }, 'Preview any resource in the browser or download the PDF for offline study.')
    ]),
    el('div', { class: 'sm-toolbar' }, [searchWrap, resultsBar]),
    chipsWrap,
    listEl,
    emptyEl
  ]);

  root.appendChild(crumbs);
  root.appendChild(hero);
  root.appendChild(resourcesSection);

  // ── Filtering ────────────────────────────────────────────
  function queryTerms() {
    return UI.normalise(state.query).split(' ').filter(Boolean);
  }

  function filteredResources() {
    var q = queryTerms();
    return resources.filter(function (r) {
      if (state.topic !== 'all' && r.topic !== state.topic) return false;
      if (!q.length) return true;
      var text = UI.normalise([r.title, r.description, r.topic, r.keywords || ''].join(' '));
      return q.every(function (term) { return text.indexOf(term) !== -1; });
    });
  }

  // ── File sizes (HEAD request, cached, graceful fallback) ──
  function hydrateSize(node) {
    var file = node.dataset.size;
    if (!file) return;

    function apply(bytes) {
      if (bytes === null || bytes === undefined || isNaN(bytes)) {
        node.hidden = true;
      } else {
        node.textContent = UI.formatBytes(bytes);
        node.hidden = false;
      }
    }

    if (Object.prototype.hasOwnProperty.call(sizeCache, file)) {
      apply(sizeCache[file]);
      return;
    }

    if (typeof window.fetch !== 'function') { apply(null); return; }

    window.fetch(file, { method: 'HEAD' }).then(function (res) {
      if (!res.ok) throw new Error('HEAD failed');
      var len = res.headers.get('content-length');
      var bytes = len === null ? null : parseInt(len, 10);
      sizeCache[file] = bytes;
      apply(bytes);
    }).catch(function () {
      sizeCache[file] = null;
      apply(null);
    });
  }

  // ── Resource card ────────────────────────────────────────
  // External reference: the whole card is one link that opens in a new tab.
  function buildExternalCard(r) {
    var host = r.site || String(r.url).replace(/^https?:\/\//, '').replace(/\/$/, '');
    var ctaText = (r.cta || 'View resource') + ' \u2197';

    return el('a', {
      class: 'sm-res sm-res--external',
      href: r.url,
      target: '_blank',
      rel: 'noopener noreferrer',
      dataset: { resource: r.id },
      'aria-label': r.title + ' \u2014 opens ' + host + ' in a new tab'
    }, [
      el('span', { class: 'sm-res-file sm-res-file--external', 'aria-hidden': 'true' }, [
        el('span', { class: 'sm-res-file-icon', html: UI.icon('external') }),
        el('span', { class: 'sm-res-file-type' }, 'WEB')
      ]),
      el('div', { class: 'sm-res-body' }, [
        el('div', { class: 'sm-res-top' }, [
          el('h3', { class: 'sm-res-title' }, r.title),
          el('span', { class: 'sm-res-tag' }, r.topic)
        ]),
        el('p', { class: 'sm-res-desc' }, r.description),
        el('p', { class: 'sm-res-meta' }, [
          el('span', null, 'External website'),
          el('span', null, host),
          el('span', null, 'Updated ' + (r.updated || cat.updated || 'recently'))
        ])
      ]),
      el('div', { class: 'sm-res-actions' }, [
        el('span', { class: 'sm-btn sm-btn--primary' }, [
          el('span', { class: 'sm-btn-icon', 'aria-hidden': 'true', html: UI.icon('external') }),
          ctaText
        ])
      ])
    ]);
  }

  function buildResourceCard(r) {
    if (r.url) return buildExternalCard(r);

    var sizeNode = el('span', { class: 'sm-res-size', dataset: { size: r.file } });
    var fileBase = String(r.file).split('/').pop();

    var card = el('article', { class: 'sm-res', dataset: { resource: r.id } }, [
      el('div', { class: 'sm-res-file', 'aria-hidden': 'true' }, [
        el('span', { class: 'sm-res-file-icon', html: UI.icon('file') }),
        el('span', { class: 'sm-res-file-type' }, 'PDF')
      ]),
      el('div', { class: 'sm-res-body' }, [
        el('div', { class: 'sm-res-top' }, [
          el('h3', { class: 'sm-res-title' }, r.title),
          el('span', { class: 'sm-res-tag' }, r.topic)
        ]),
        el('p', { class: 'sm-res-desc' }, r.description),
        el('p', { class: 'sm-res-meta' }, [
          el('span', null, 'PDF'),
          el('span', null, UI.plural(r.pages || 0, 'page')),
          sizeNode,
          el('span', null, 'Updated ' + (r.updated || cat.updated || 'recently'))
        ])
      ]),
      el('div', { class: 'sm-res-actions' }, [
        el('button', {
          type: 'button',
          class: 'sm-btn sm-btn--ghost',
          dataset: { preview: r.id },
          'aria-label': 'Preview ' + r.title
        }, [
          el('span', { class: 'sm-btn-icon', 'aria-hidden': 'true', html: UI.icon('eye') }),
          'View'
        ]),
        el('a', {
          class: 'sm-btn sm-btn--primary',
          href: r.file,
          download: fileBase,
          'aria-label': 'Download ' + r.title + ' as PDF'
        }, [
          el('span', { class: 'sm-btn-icon', 'aria-hidden': 'true', html: UI.icon('download') }),
          'Download'
        ])
      ])
    ]);

    hydrateSize(sizeNode);
    return card;
  }

  // ── Render grouped resources ─────────────────────────────
  function renderResources() {
    var visible = filteredResources();
    var byTopic = {};
    visible.forEach(function (r) {
      if (!byTopic[r.topic]) byTopic[r.topic] = [];
      byTopic[r.topic].push(r);
    });

    listEl.textContent = '';

    topics.forEach(function (topic, index) {
      var items = byTopic[topic];
      if (!items || !items.length) return;

      var group = el('section', { class: 'sm-topic-group', 'aria-label': topic }, [
        el('div', { class: 'sm-topic-head' }, [
          el('span', { class: 'sm-topic-num', 'aria-hidden': 'true' }, String(index + 1).padStart(2, '0')),
          el('h3', { class: 'sm-topic-title' }, topic),
          el('span', { class: 'sm-topic-count' }, UI.plural(items.length, 'resource'))
        ]),
        el('div', { class: 'sm-res-list' }, items.map(buildResourceCard))
      ]);
      listEl.appendChild(group);
    });

    var hasFilter = state.topic !== 'all' || state.query.trim() !== '';
    listEl.hidden = visible.length === 0;
    emptyEl.hidden = visible.length !== 0;
    countEl.textContent = 'Showing ' + visible.length + ' of ' + UI.plural(resources.length, 'resource');
    clearBtn.hidden = !hasFilter;
  }

  function resetFilters() {
    state.query = '';
    state.topic = 'all';
    searchInput.value = '';
    chipButtons.forEach(function (btn) {
      var active = btn.dataset.topic === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderResources();
    searchInput.focus();
  }

  searchInput.addEventListener('input', function () {
    state.query = searchInput.value;
    renderResources();
  });
  clearBtn.addEventListener('click', resetFilters);
  var emptyClear = document.getElementById('res-empty-clear');
  if (emptyClear) emptyClear.addEventListener('click', resetFilters);

  renderResources();

  // ── Preview modal ────────────────────────────────────────
  var modal = document.getElementById('preview-modal');
  if (!modal) return;

  var frame = document.getElementById('preview-frame');
  var previewTitle = document.getElementById('preview-title');
  var previewMeta = document.getElementById('preview-meta');
  var previewDownload = document.getElementById('preview-download');
  var closeBtn = document.getElementById('preview-close');
  var lastFocused = null;

  function openPreview(id) {
    var res = resourceMap[id];
    if (!res) return;

    lastFocused = document.activeElement;
    previewTitle.textContent = res.title;
    previewMeta.textContent = 'PDF · ' + UI.plural(res.pages || 0, 'page') + ' · ' + res.topic;
    previewDownload.setAttribute('href', res.file);
    previewDownload.setAttribute('download', String(res.file).split('/').pop());
    frame.setAttribute('title', 'Preview of ' + res.title);
    frame.setAttribute('src', res.file + '#view=FitH&navpanes=0&toolbar=0');

    modal.hidden = false;
    document.body.classList.add('sm-modal-open');
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
      closeBtn.focus();
    });
  }

  function closePreview() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('sm-modal-open');
    window.setTimeout(function () {
      if (!modal.classList.contains('is-open')) {
        modal.hidden = true;
        frame.setAttribute('src', 'about:blank');
      }
    }, 220);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.addEventListener('click', function (e) {
    var openTrigger = e.target.closest ? e.target.closest('[data-preview]') : null;
    if (openTrigger) {
      openPreview(openTrigger.dataset.preview);
      return;
    }
    var closeTrigger = e.target.closest ? e.target.closest('[data-close]') : null;
    if (closeTrigger && modal.contains(closeTrigger)) {
      closePreview();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closePreview();
      return;
    }

    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(
        modal.querySelectorAll('a[href], button:not([disabled]), iframe')
      ).filter(function (node) { return node.offsetParent !== null || node === document.activeElement; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
