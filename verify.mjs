import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const read = name => fs.readFileSync(path.join(dir, name), 'utf8');
const manifest = JSON.parse(read('manifest.json'));
assert.deepEqual(manifest.permissions, ['storage']);
assert.deepEqual(manifest.content_scripts[0].matches, ['https://open.spotify.com/*']);
for (const name of [...manifest.content_scripts[0].js, ...manifest.content_scripts[0].css, manifest.action.default_popup, 'popup.css', 'popup.js']) assert(fs.existsSync(path.join(dir, name)), name);
for (const name of ['settings.js', 'theme.js', 'hud.js', 'media.js', 'popup.js']) new vm.Script(read(name));
const attrs = new Map(), properties = new Map();
let onChange, initialResolve;
const queue = [];
const context = vm.createContext({
  document: { documentElement: {
    toggleAttribute: (key, value) => value ? attrs.set(key, '') : attrs.delete(key),
    setAttribute: (key, value) => attrs.set(key, value),
    style: { setProperty: (key, value) => properties.set(key, value) }
  }, body: {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
  chrome: { storage: { onChanged: { addListener: callback => { onChange = callback; } }, local: { get: () => new Promise(resolve => { initialResolve = resolve; }) } } },
  requestAnimationFrame: callback => queue.push(callback),
  MutationObserver: class { observe() {} }
});
vm.runInContext(read('settings.js'), context);
const normalized = context.S24.normalize({ fontSize: 1000, spacing: 'invalid', accent: 'teal', style: 'toString' });
assert.equal(normalized.fontSize, 16);
assert.equal(normalized.spacing, 16);
assert.equal(normalized.accent, 'green');
assert.equal(normalized.style, 'classic');
assert.deepEqual({ ...context.S24.normalize({}) }, { ...context.S24.defaults }, 'defaults should survive normalization');
// Switching style brings its palette along, but never replaces a custom choice.
const hud = context.S24.withStyle(context.S24.defaults, 'hud');
assert.equal(hud.accent, 'cyan');
assert.equal(hud.borderColor, '#323232');
assert.deepEqual({ ...context.S24.withStyle(hud, 'classic') }, { ...context.S24.defaults });
assert.equal(context.S24.withStyle({ ...context.S24.defaults, accent: 'red' }, 'hud').accent, 'red');
vm.runInContext(read('theme.js'), context);
assert(attrs.has('data-s24'));
assert.equal(attrs.get('data-s24-accent'), 'green');
assert.equal(attrs.get('data-s24-style'), 'classic', 'existing installs keep the classic look');
onChange({ spotifySystem24: { newValue: { enabled: false, accent: 'cyan', fontSize: 15 } } }, 'local');
assert(!attrs.has('data-s24'));
assert.equal(attrs.get('data-s24-accent'), 'cyan');
assert.equal(properties.get('--s24-font-size'), '15px');
// A delayed startup read must not overwrite a newer live setting change.
initialResolve({ spotifySystem24: { enabled: true } });
await new Promise(resolve => setImmediate(resolve));
assert(!attrs.has('data-s24'));
onChange({ spotifySystem24: { newValue: { enabled: true, glow: true, mediaFit: true, mediaSource: 'cover' } } }, 'local');
assert(attrs.has('data-s24'));
assert(attrs.has('data-s24-glow'));
assert(attrs.has('data-s24-media-fit'));
assert.equal(attrs.get('data-s24-media-source'), 'cover');
assert.equal(context.S24.normalize({ mediaSource: 'other' }).mediaSource, 'video');
assert(!attrs.has('data-s24-banner'));
queue.forEach(callback => callback());
const cardAttrs = new Map();
const card = { hasAttribute: key => cardAttrs.has(key), setAttribute: (key, value) => cardAttrs.set(key, value), removeAttribute: key => cardAttrs.delete(key) };
const pauseButton = { closest: selector => selector.includes('now-playing-bar') ? null : card };
let active = true;
context.document.querySelectorAll = selector => {
  if (selector.startsWith('button[aria-label')) return active ? [pauseButton] : [];
  if (selector === '[data-s24-playing]') return cardAttrs.has('data-s24-playing') ? [card] : [];
  return [];
};
onChange({ spotifySystem24: { newValue: { enabled: true } } }, 'local');
queue.at(-1)();
assert(cardAttrs.has('data-s24-playing'), 'native playing card should be marked');
active = false;
onChange({ spotifySystem24: { newValue: { enabled: true } } }, 'local');
queue.at(-1)();
assert(!cardAttrs.has('data-s24-playing'), 'stale playing card marker should be cleared');
const css = read('theme.css');
const hudCss = read('hud.css');
for (const sheet of [css, hudCss, read('media.css')]) assert(!sheet.replace(/\/\*[\s\S]*?\*\//g, '').includes(':has('), ':has() restyles the whole page on every hover');
for (const [, file] of hudCss.matchAll(/__MSG_@@extension_id__\/([^"]+)/g)) assert(fs.existsSync(path.join(dir, file)), file);
for (const accent of ['green', 'cyan', 'red', 'purple', 'amber']) assert(hudCss.includes(`hud/${accent}.webp`), accent);
for (const line of hudCss.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}/g, '').match(/^\s*[^\s@/}][^;{}]*(?=\{)/gm)) {
  for (const selector of line.split(/,\s*\n/)) assert(/data-s24-style="hud"|data-s24-(backdrop|trail)/.test(selector), 'ungated HUD rule: ' + selector);
}
assert(!css.includes('[data-testid="progress-bar-background"] > div'), 'full-width clipping wrappers must not be painted');
assert(css.includes('--is-active-fg-color: var(--s24-accent)'), 'native hover fill should follow the accent');
assert(css.includes('button[data-testid="play-button"]'), 'play surface rules must target actual buttons');
assert(css.includes('text-shadow:') && css.includes('text-decoration: none !important'), 'text glow replaces hover outlines');
console.log('PASS: manifest, script syntax, preferences, live updates, off switch, startup race, active card changes, slider/button CSS guards, and HUD style gating.');
