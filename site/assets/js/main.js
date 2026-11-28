/*
 * main.js — page behaviour: mobile menu, active link, data-driven lists,
 * scroll reveal and e-mail link assembly. Depends on window.SiteI18n.
 * All dynamic content is inserted with textContent (never innerHTML).
 */
(function () {
  'use strict';

  var i18n = window.SiteI18n;

  // ---------- helpers ----------
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function isSafeUrl(url) {
    return typeof url === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(url);
  }

  // ---------- mobile menu ----------
  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
      var label = i18n ? i18n.t(open ? 'ui.menuClose' : 'ui.menuOpen') : (open ? 'Close menu' : 'Open menu');
      toggle.setAttribute('aria-label', label);
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('i18n:change', function () {
      setOpen(toggle.getAttribute('aria-expanded') === 'true');
    });
    // REV-02: the first i18n:change fires before this listener exists,
    // so translate the button label once now.
    setOpen(false);

    // REV-01: Safari < 14 has no MediaQueryList.addEventListener.
    var wide = window.matchMedia('(min-width: 900px)');
    var onWide = function (mq) { if (mq.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  // ---------- active navigation link ----------
  function markActive() {
    var page = document.body.getAttribute('data-page');
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === page) a.setAttribute('aria-current', 'page');
    });
  }

  // ---------- collection renderers ----------
  var renderers = {
    timeline: function (items) {
      var list = el('ol', 'timeline');
      items.forEach(function (item) {
        var li = el('li', 'timeline-item reveal');
        li.appendChild(el('p', 'timeline-period', item.period));
        var body = el('div', 'timeline-body');
        body.appendChild(el('h3', 'timeline-title', item.title));
        if (item.place) body.appendChild(el('p', 'timeline-place', item.place));
        if (item.text) body.appendChild(el('p', null, item.text));
        li.appendChild(body);
        list.appendChild(li);
      });
      return list;
    },

    cards: function (items) {
      var list = el('ul', 'card-grid');
      items.forEach(function (item) {
        var li = el('li', 'card reveal');
        if (item.tag) li.appendChild(el('p', 'card-tag', item.tag));
        li.appendChild(el('h3', 'card-title', item.title));
        if (item.text) li.appendChild(el('p', null, item.text));
        list.appendChild(li);
      });
      return list;
    },

    groups: function (groups) {
      var wrap = el('div', 'groups');
      groups.forEach(function (group) {
        var section = el('section', 'group reveal');
        var id = 'group-' + group.id;
        var h = el('h2', 'group-title', group.title);
        h.id = id;
        section.setAttribute('aria-labelledby', id);
        section.appendChild(h);
        var ul = el('ul', 'group-list');
        group.items.forEach(function (item) {
          var li = el('li');
          var head = el('p', 'group-item-title', item.title);
          if (item.year) head.appendChild(el('span', 'group-item-year', ' · ' + item.year));
          li.appendChild(head);
          if (item.text) li.appendChild(el('p', 'group-item-text', item.text));
          ul.appendChild(li);
        });
        section.appendChild(ul);
        wrap.appendChild(section);
      });
      return wrap;
    },

    projects: function (items) {
      var list = el('ul', 'project-list');
      items.forEach(function (item) {
        var li = el('li', 'project reveal');
        li.appendChild(el('h3', 'project-title', item.title));
        li.appendChild(el('p', null, item.text));
        if (item.tech && item.tech.length) {
          var tags = el('ul', 'tags');
          tags.setAttribute('aria-label', i18n.t('projects.techLabel'));
          item.tech.forEach(function (tech) { tags.appendChild(el('li', 'tag', tech)); });
          li.appendChild(tags);
        }
        if (isSafeUrl(item.link)) {
          var a = el('a', 'project-link', item.linkLabel || i18n.t('projects.open'));
          a.href = item.link;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.appendChild(el('span', 'sr-only', ' ' + i18n.t('ui.newTab')));
          li.appendChild(a);
        }
        list.appendChild(li);
      });
      return list;
    }
  };

  function renderCollections() {
    if (!i18n) return;
    document.querySelectorAll('[data-collection]').forEach(function (container) {
      var data = i18n.t(container.getAttribute('data-collection'));
      var render = renderers[container.getAttribute('data-type')];
      if (!Array.isArray(data) || !render) return;
      container.replaceChildren(render(data));
    });
    observeReveal();
  }

  // ---------- scroll reveal (respects reduced motion via CSS) ----------
  var observer = null;
  function observeReveal() {
    var items = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -40px 0px' });
    }
    // DEF-01: elements rendered while the page was still hidden were never reported
    // as intersecting. Reveal everything already in the viewport on the next frame;
    // only elements below the fold wait for the observer.
    requestAnimationFrame(function () {
      items.forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) n.classList.add('is-visible');
        else observer.observe(n);
      });
    });
  }

  // ---------- e-mail link (address split to reduce scraping) ----------
  function initEmail() {
    document.querySelectorAll('[data-email-user]').forEach(function (a) {
      var user = a.getAttribute('data-email-user');
      var domain = a.getAttribute('data-email-domain');
      if (!user || !domain) return;
      var address = user + '@' + domain;
      a.href = 'mailto:' + address;
      var target = a.querySelector('.email-text');
      if (target) target.textContent = address;
    });
  }

  // ---------- footer year ----------
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (n) {
      n.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener('i18n:change', renderCollections);
  document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    markActive();
    initEmail();
    initYear();
    observeReveal();
  });
})();
