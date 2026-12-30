// ============================================================
// study-hub.js — renders category cards, search and filters
// ============================================================
(function () {
  'use strict';

  var OST = window.OST_STUDY;
  var UI = window.OST_STUDY_UI;
  var el = UI.el;

  var grid = document.getElementById('category-grid');
  var searchInput = document.getElementById('hub-search');
  var segButtons = Array.prototype.slice.call(document.querySelectorAll('.sm-seg-btn'));
  var countEl = document.getElementById('hub-count');
  var clearBtn = document.getElementById('hub-clear');
  var emptyEl = document.getElementById('hub-empty');
  var emptyClearBtn = document.getElementById('hub-empty-clear');

  if (!OST || !grid) return;

  var state = { query: '', filter: 'all' };

  // ── Stats ────────────────────────────────────────────────
  function setText(id, value) {
    var node = document.getElementById(id);
    if (node) node.textContent = String(value);
  }
  setText('stat-available', OST.getAvailableCategories().length);
  setText('stat-soon', OST.getComingSoonCategories().length);
  setText('stat-resources', OST.totalResources());

  // ── Searching ────────────────────────────────────────────
  function terms(query) {
    return UI.normalise(query).split(' ').filter(Boolean);
  }

  function haystack(cat) {
    return UI.normalise([
      cat.title,
      cat.description,
      cat.keywords || '',
      cat.id.replace(/-/g, ' '),
      (cat.highlights || []).join(' '),
      (cat.topics || []).join(' '),
      (cat.resources || []).map(function (r) { return r.title + ' ' + r.description; }).join(' ')
    ].join(' '));
  }

  function matches(cat, queryTerms) {
    if (!queryTerms.length) return true;
    var text = haystack(cat);
    return queryTerms.every(function (term) { return text.indexOf(term) !== -1; });
  }

  function visibleCategories() {
    var queryTerms = terms(state.query);
    return OST.categories.filter(function (cat) {
      var available = OST.isAvailable(cat);
      if (state.filter === 'available' && !available) return false;
      if (state.filter === 'soon' && available) return false;
      return matches(cat, queryTerms);
    });
  }

  // ── Card builders ────────────────────────────────────────
  function resourceCount(cat) {
    return OST.isAvailable(cat) && Array.isArray(cat.resources) ? cat.resources.length : 0;
  }

  function buildCard(cat) {
    var available = OST.isAvailable(cat);
    var href = OST.categoryHref(cat, 'study-materials/');

    // Available categories are real links; Coming Soon categories are inert
    // articles with no href, no tabindex and no click handler.
    var card = el(available ? 'a' : 'article', {
      class: 'sm-card ' + (available ? 'sm-card--available' : 'sm-card--soon'),
      dataset: { category: cat.id }
    });
    if (available) {
      card.setAttribute('href', href);
    } else {
      card.setAttribute('aria-label', cat.title + ' — Coming Soon');
    }

    var badge = available
      ? el('span', { class: 'sm-badge sm-badge--count' }, [
          el('span', { class: 'sm-badge-dot', 'aria-hidden': 'true' }),
          UI.plural(resourceCount(cat), 'resource')
        ])
      : el('span', { class: 'sm-badge sm-badge--soon' }, 'Coming Soon');

    var top = el('div', { class: 'sm-card-top' }, [
      el('span', { class: 'sm-card-icon', html: UI.icon(cat.icon) }),
      badge
    ]);

    var title = el('h2', { class: 'sm-card-title' }, cat.title);
    var desc = el('p', { class: 'sm-card-desc' }, cat.description);

    var list = el('ul', { class: 'sm-card-list' }, (cat.highlights || []).map(function (item) {
      var tick = el('span', {
        class: 'sm-card-tick' + (available ? '' : ' sm-card-tick--muted'),
        'aria-hidden': 'true',
        html: available ? UI.icon('check') : ''
      });
      return el('li', null, [tick, el('span', null, item)]);
    }));

    var foot;
    if (available) {
      foot = el('div', { class: 'sm-card-foot' }, [
        el('span', { class: 'sm-card-cta' }, [
          'Explore Materials',
          el('span', { class: 'sm-card-arrow', 'aria-hidden': 'true', html: UI.icon('arrow') })
        ])
      ]);
    } else {
      foot = el('div', { class: 'sm-card-foot' }, [
        el('span', { class: 'sm-card-label' }, [
          el('span', { class: 'sm-card-label-icon', 'aria-hidden': 'true', html: UI.icon('clock') }),
          'Coming Soon'
        ])
      ]);
    }

    card.appendChild(top);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(list);
    card.appendChild(foot);
    return card;
  }

  // ── Render ───────────────────────────────────────────────
  function render() {
    var visible = visibleCategories();
    var total = OST.categories.length;

    grid.textContent = '';
    visible.forEach(function (cat) {
      grid.appendChild(buildCard(cat));
    });

    grid.hidden = visible.length === 0;
    emptyEl.hidden = visible.length !== 0;

    var hasFilter = state.filter !== 'all' || state.query.trim() !== '';
    countEl.textContent = 'Showing ' + visible.length + ' of ' + total + ' collections';
    clearBtn.hidden = !hasFilter;
  }

  function clearFilters() {
    state.query = '';
    state.filter = 'all';
    searchInput.value = '';
    segButtons.forEach(function (btn) {
      var active = btn.dataset.filter === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    render();
    searchInput.focus();
  }

  // ── Events ───────────────────────────────────────────────
  searchInput.addEventListener('input', function () {
    state.query = searchInput.value;
    render();
  });

  segButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.filter = btn.dataset.filter;
      segButtons.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      render();
    });
  });

  clearBtn.addEventListener('click', clearFilters);
  if (emptyClearBtn) emptyClearBtn.addEventListener('click', clearFilters);

  render();
})();
