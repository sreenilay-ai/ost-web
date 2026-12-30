// ============================================================
// study-common.js — shared icons, cursor and helpers
// ============================================================
(function () {
  'use strict';

  var STROKE = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';

  var icons = {
    code: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M8.5 7.5 3.5 12l5 4.5"/><path d="M15.5 7.5 20.5 12l-5 4.5"/><path d="M13.5 5.5 10.5 18.5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z"/><path d="M6.5 11.5v4.3c1.4 1.3 3.3 2 5.5 2s4.1-.7 5.5-2v-4.3"/><path d="M21.5 9.5v4.5"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx="0.8"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.5l-1.9-5.7L4.5 10.9 10.1 9 12 3.5Z"/><path d="M18.5 15.5v4M16.5 17.5h4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M12 3.2 19 6v5.6c0 4.2-2.8 7.4-7 9.2-4.2-1.8-7-5-7-9.2V6l7-2.8Z"/><path d="m9 12.1 2.1 2.1 4-4.2"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><rect x="3.2" y="7.5" width="17.6" height="12" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3.2 12.5h17.6"/><path d="M10.5 12.5v1.8h3v-1.8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M4.5 12h15"/><path d="m13.5 6 6 6-6 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/></svg>',
    search: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="m5 12.5 4.4 4.4L19 6.8"/></svg>',
    eye: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M2.8 12s3.3-6 9.2-6 9.2 6 9.2 6-3.3 6-9.2 6-9.2-6-9.2-6Z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    download: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M12 4v10.5"/><path d="m7.8 10.5 4.2 4.2 4.2-4.2"/><path d="M4.5 18.5h15"/></svg>',
    close: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    external: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M13.5 4.5H19.5V10.5"/><path d="M19.5 4.5 11 13"/><path d="M18 14.5v3.2a1.8 1.8 0 0 1-1.8 1.8H6.3a1.8 1.8 0 0 1-1.8-1.8V7.8A1.8 1.8 0 0 1 6.3 6h3.2"/></svg>',
    file: '<svg viewBox="0 0 24 24" ' + STROKE + ' aria-hidden="true"><path d="M6.5 3.5h7l4.5 4.5v12.5h-11.5V3.5Z"/><path d="M13.5 3.5V8H18"/><path d="M9 12.5h6M9 15.5h6"/></svg>'
  };

  function icon(name) {
    return icons[name] || icons.file;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === 'class') node.className = val;
        else if (key === 'text') node.textContent = val;
        else if (key === 'html') node.innerHTML = val;
        else if (key === 'dataset') {
          Object.keys(val).forEach(function (dk) { node.dataset[dk] = val[dk]; });
        } else {
          node.setAttribute(key, val === true ? '' : val);
        }
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach(function (child) {
        if (child === null || child === undefined) return;
        node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function plural(count, one, many) {
    return count + ' ' + (count === 1 ? one : (many || one + 's'));
  }

  // ── Custom cursor (matches the Open Source Tech landing page) ──
  function initCursor() {
    var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    var dot = el('div', { class: 'sm-cursor', 'aria-hidden': 'true' });
    document.body.appendChild(dot);
    document.body.classList.add('has-custom-cursor');

    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;
    var raf = null;

    function paint() {
      raf = null;
      dot.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
    }

    document.addEventListener('mousemove', function (e) {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = window.requestAnimationFrame(paint);
      var target = e.target;
      var isText = target && target.closest && target.closest('input, textarea, select');
      var isHover = target && target.closest && target.closest('a, button, .sm-chip, .sm-card--available, .sm-res');
      dot.classList.toggle('is-text', !!isText);
      dot.classList.toggle('is-hover', !!isHover && !isText);
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      dot.classList.remove('is-hover');
    });
  }

  // ── Shared search normalisation ──
  function normalise(str) {
    return String(str || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  window.OST_STUDY_UI = {
    icon: icon,
    el: el,
    formatBytes: formatBytes,
    plural: plural,
    normalise: normalise,
    initCursor: initCursor
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCursor);
  } else {
    initCursor();
  }
})();
