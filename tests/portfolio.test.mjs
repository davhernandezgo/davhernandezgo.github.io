import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const scriptSource = fs.readFileSync(path.join(rootDir, 'script.js'), 'utf8');

function createDomSandbox({ throwOnStorage = false, search = '' } = {}) {
  const attributes = {
    html: new Map([
      ['lang', 'es'],
      ['data-theme', 'dark']
    ])
  };

  const makeElement = (id, initialAttrs = {}) => {
    const attrs = new Map(Object.entries(initialAttrs));
    const classes = new Set(initialAttrs.active ? ['active'] : []);
    const listeners = new Map();
    return {
      id,
      innerHTML: '',
      textContent: '',
      focused: false,
      classList: {
        add: (cls) => classes.add(cls),
        remove: (cls) => classes.delete(cls),
        toggle: (cls, force) => (force ? classes.add(cls) : classes.delete(cls)),
        contains: (cls) => classes.has(cls)
      },
      setAttribute: (k, v) => attrs.set(k, String(v)),
      getAttribute: (k) => attrs.get(k) ?? null,
      removeAttribute: (k) => attrs.delete(k),
      hasAttribute: (k) => attrs.has(k),
      addEventListener: (type, fn) => {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
      dispatchEvent: (type, eventObj = {}) => {
        for (const fn of listeners.get(type) ?? []) {
          fn(eventObj);
        }
      },
      focus() {
        this.focused = true;
      }
    };
  };

  const langBtn = makeElement('lang-toggle');
  const langPill = makeElement('lang-pill');
  const themeBtn = makeElement('theme-toggle');
  const yearEl = makeElement('year');
  const i18nNode = makeElement('i18n-sample', { 'data-i18n': 'nav.projects' });

  const tabs = [
    makeElement('tab-hexagonal', { 'data-tab': 'hexagonal', 'aria-selected': 'true', active: true }),
    makeElement('tab-outbox', { 'data-tab': 'outbox', 'aria-selected': 'false' }),
    makeElement('tab-concurrency', { 'data-tab': 'concurrency', 'aria-selected': 'false' })
  ];
  const panels = [
    makeElement('panel-hexagonal', { 'data-panel': 'hexagonal', active: true }),
    makeElement('panel-outbox', { 'data-panel': 'outbox', hidden: '' }),
    makeElement('panel-concurrency', { 'data-panel': 'concurrency', hidden: '' })
  ];

  const byId = new Map([
    ['lang-toggle', langBtn],
    ['theme-toggle', themeBtn],
    ['year', yearEl]
  ]);

  const storageStore = new Map();
  const localStorageMock = throwOnStorage
    ? {
        getItem() {
          throw new Error('SecurityError: storage disabled');
        },
        setItem() {
          throw new Error('SecurityError: storage disabled');
        }
      }
    : {
        getItem: (k) => storageStore.get(k) ?? null,
        setItem: (k, v) => storageStore.set(k, String(v))
      };

  const documentMock = {
    documentElement: {
      setAttribute: (k, v) => attributes.html.set(k, String(v)),
      getAttribute: (k) => attributes.html.get(k) ?? null
    },
    getElementById: (id) => byId.get(id) ?? null,
    querySelector: (selector) => {
      if (selector === '#lang-toggle .lang-pill') return langPill;
      return null;
    },
    querySelectorAll: (selector) => {
      if (selector === '[data-i18n]') return [i18nNode];
      if (selector === '.arch-tab') return tabs;
      if (selector === '.arch-panel') return panels;
      return [];
    }
  };

  const windowMock = {
    location: { search },
    localStorage: localStorageMock,
    matchMedia: () => ({ matches: false })
  };

  vm.runInNewContext(scriptSource, {
    window: windowMock,
    document: documentMock,
    localStorage: localStorageMock,
    URLSearchParams,
    Map,
    Date
  });

  return { attributes, langBtn, langPill, themeBtn, yearEl, i18nNode, tabs, panels };
}

describe('Portfolio HTML, i18n, Security & Accessibility Verification', () => {
  it('ensures every data-i18n key in index.html exists in both es and en dictionaries', () => {
    const htmlKeys = new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]));
    assert.ok(htmlKeys.size > 30, 'Expected i18n keys in index.html');

    const translationsMatch = scriptSource.match(/const translations = (\{[\s\S]*?\n  \});/);
    assert.ok(translationsMatch, 'Could not locate translations dictionary in script.js');
    const translations = vm.runInNewContext(`(${translationsMatch[1]})`);

    for (const key of htmlKeys) {
      assert.ok(key in translations.es, `Missing Spanish translation for '${key}'`);
      assert.ok(key in translations.en, `Missing English translation for '${key}'`);
    }

    const esKeys = Object.keys(translations.es);
    const enKeys = Object.keys(translations.en);
    assert.deepEqual(new Set(esKeys), new Set(enKeys), 'ES and EN translation keysets must match');
  });

  it('verifies internal hash anchors resolve to real element IDs and external links are hardened', () => {
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const internalLinks = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.ok(internalLinks.length >= 5);
    for (const targetId of internalLinks) {
      assert.ok(ids.has(targetId), `Broken internal anchor href="#${targetId}"`);
    }

    const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((m) => m[0]);
    assert.ok(blankLinks.length > 0);
    for (const tag of blankLinks) {
      assert.match(tag, /rel="[^"]*noopener[^"]*noreferrer[^"]*"/, `External link missing noopener noreferrer: ${tag}`);
    }
  });

  it('pairs every ARIA tab with a matching tabpanel via aria-controls and aria-labelledby', () => {
    const tabMatches = [...html.matchAll(/id="(tab-[^"]+)"[^>]*aria-controls="([^"]+)"[^>]*data-tab="([^"]+)"/g)];
    assert.equal(tabMatches.length, 3);
    for (const [, tabId, panelId, tabName] of tabMatches) {
      const panelRegex = new RegExp(`id="${panelId}"[^>]*role="tabpanel"[^>]*aria-labelledby="${tabId}"[^>]*data-panel="${tabName}"`);
      assert.match(html, panelRegex, `Missing paired tabpanel for ${tabId}`);
    }
  });

  it('handles disabled localStorage gracefully and supports i18n, theme, and keyboard tab switching', () => {
    const dom = createDomSandbox({ throwOnStorage: true });

    assert.equal(dom.attributes.html.get('lang'), 'es');
    assert.equal(dom.i18nNode.innerHTML, 'Proyectos Java');
    assert.equal(dom.yearEl.textContent, String(new Date().getFullYear()));

    // Toggle language ES -> EN
    dom.langBtn.dispatchEvent('click');
    assert.equal(dom.attributes.html.get('lang'), 'en');
    assert.equal(dom.i18nNode.innerHTML, 'Java Projects');
    assert.equal(dom.langPill.textContent, 'EN → ES');

    // Toggle theme dark -> light
    dom.themeBtn.dispatchEvent('click');
    assert.equal(dom.attributes.html.get('data-theme'), 'light');
    assert.equal(dom.themeBtn.getAttribute('aria-pressed'), 'true');

    // Keyboard ArrowRight navigation across tabs
    let prevented = false;
    dom.tabs[0].dispatchEvent('keydown', {
      key: 'ArrowRight',
      preventDefault: () => {
        prevented = true;
      }
    });
    assert.equal(prevented, true);
    assert.equal(dom.tabs[1].getAttribute('aria-selected'), 'true');
    assert.equal(dom.tabs[1].focused, true);
    assert.equal(dom.panels[1].hasAttribute('hidden'), false);
    assert.equal(dom.panels[0].hasAttribute('hidden'), true);
    assert.equal(dom.langBtn.getAttribute('aria-label'), 'Cambiar idioma a español');
    assert.equal(dom.themeBtn.getAttribute('aria-label'), 'Switch to dark theme');
  });

  it('honors ?lang=en query parameter, avoids orphan i18n keys, and verifies CSS & local asset integrity', () => {
    const dom = createDomSandbox({ search: '?lang=en' });
    assert.equal(dom.attributes.html.get('lang'), 'en');
    assert.equal(dom.i18nNode.innerHTML, 'Java Projects');
    assert.equal(dom.langBtn.getAttribute('aria-label'), 'Cambiar idioma a español');

    const htmlKeys = new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]));
    const translationsMatch = scriptSource.match(/const translations = (\{[\s\S]*?\n  \});/);
    const translations = vm.runInNewContext(`(${translationsMatch[1]})`);
    for (const key of Object.keys(translations.es)) {
      assert.ok(htmlKeys.has(key), `Orphan i18n key '${key}' not referenced in index.html`);
    }

    for (const asset of ['favicon.svg', 'styles.css', 'script.js']) {
      assert.ok(html.includes(asset), `Expected index.html to reference ${asset}`);
      assert.ok(fs.existsSync(path.join(rootDir, asset)), `Missing referenced asset ${asset}`);
    }

    const css = fs.readFileSync(path.join(rootDir, 'styles.css'), 'utf8');
    const openBraces = (css.match(/\{/g) || []).length;
    const closeBraces = (css.match(/\}/g) || []).length;
    assert.equal(openBraces, closeBraces, 'Balanced curly braces required in styles.css');
  });
});
