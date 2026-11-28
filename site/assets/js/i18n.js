/*
 * i18n.js — language detection, persistence and switching.
 * Loaded in <head> after the dictionaries (lang/en.js, ru.js, kk.js).
 *
 * Markup contract:
 *   data-i18n="path.to.key"                 → element.textContent
 *   data-i18n-attr="alt:key;aria-label:key" → element attributes
 *   <title data-i18n="...">, <meta name="description" data-i18n-attr="content:...">
 *
 * Fires `i18n:change` on document with detail { lang } after every apply.
 */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en', 'uz'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'site-lang';
  var dictionaries = window.I18N || {};
  var current = DEFAULT_LANG;

  function isSupported(lang) {
    return SUPPORTED.indexOf(lang) !== -1 && !!dictionaries[lang];
  }

  function readStored() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function store(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: ignore */ }
  }

  function detect() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl && isSupported(fromUrl)) { store(fromUrl); return fromUrl; }

    var stored = readStored();
    if (stored && isSupported(stored)) return stored;

    var browser = (navigator.languages || [navigator.language || ''])
      .map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    for (var i = 0; i < browser.length; i++) {
      if (isSupported(browser[i])) return browser[i];
    }
    return DEFAULT_LANG;
  }

  /** Look up "a.b.c" in the dictionary; fall back to English, then to the key itself. */
  function t(key, lang) {
    var path = String(key).split('.');
    function walk(dict) {
      var node = dict;
      for (var i = 0; i < path.length; i++) {
        if (node == null) return undefined;
        node = node[path[i]];
      }
      return node;
    }
    var value = walk(dictionaries[lang || current]);
    if (value === undefined) value = walk(dictionaries[DEFAULT_LANG]);
    if (value === undefined) {
      if (window.console) console.warn('[i18n] missing key:', key);
      return key;
    }
    return value;
  }

  function apply() {
    var root = document.documentElement;
    root.lang = current;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var value = t(parts[1].trim());
        if (typeof value === 'string') el.setAttribute(parts[0].trim(), value);
      });
    });

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === current));
    });

    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: current } }));
    root.classList.remove('i18n-pending');
  }

  function setLang(lang) {
    if (!isSupported(lang) || lang === current) return;
    current = lang;
    store(lang);
    apply();
  }

  // --- start-up -------------------------------------------------------------
  current = detect();
  document.documentElement.lang = current;
  document.documentElement.classList.add('js');
  if (current !== DEFAULT_LANG) {
    // Avoid a flash of English fallback text; always reveal after 1.5 s.
    document.documentElement.classList.add('i18n-pending');
    setTimeout(function () { document.documentElement.classList.remove('i18n-pending'); }, 1500);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
    });
    apply();
  });

  window.SiteI18n = {
    t: t,
    setLang: setLang,
    get lang() { return current; },
    supported: SUPPORTED.slice()
  };
})();
