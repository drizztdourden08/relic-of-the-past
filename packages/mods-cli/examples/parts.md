<!-- @layer packages @kind doc -->
# Tiny mods

Mods with one part of the app each, made for tests. `rotp-mod` checks and packs all of them on every change.

## tiny-actions

```js app.js
export const start = async (app) => { let n = 0; app.actions.on('count', async () => { n += 1; await app.store.set('n', n); await app.notify(app.text('counted', { n })); }); };
```

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-actions", "name": "Tiny Actions", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "boxed", "api": "0.1", "adds": {"pages": [{"id": "one", "title": "page", "as": "page", "script": "one.js"}], "actions": [{"id": "count", "label": "count", "description": "count-more", "icon": "star", "in": ["menu", "title-bar"]}, {"id": "open", "label": "open", "icon": "no-such-icon", "opens": "one", "in": ["menu"]}]}, "texts": ["en", "de"], "app": "app.js"}
```

```js one.js
export const draw = (page) => { page.root.textContent = 'tiny actions page'; };
```

```json texts/de.json
{"page": "Kleine Befehle", "count": "Eins mehr", "count-more": "Zählt eins dazu", "open": "Kleine Seite öffnen", "counted": "Gezählt: {n}"}
```

```json texts/en.json
{"page": "Tiny actions", "count": "Count one more", "count-more": "Adds one", "open": "Open the tiny page", "counted": "Counted {n}"}
```

## tiny-character

Pack: `a.rsp` from `packs/tiny-character.rsp`

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-character", "name": "Tiny Character", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "content", "api": "0.1", "adds": {"content": [{"kind": "character", "file": "a.rsp"}]}}
```

## tiny-colours

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-colours", "name": "Tiny Colours", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "content", "api": "0.1", "adds": {"colours": {"primary": "#58c4e8", "secondary": "#e88a58", "gradient-from": "#102a38", "gradient-to": "#0a0d0f"}}}
```

## tiny-hud

Pack: `a.rhud` from `packs/tiny-hud.rhud`

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-hud", "name": "Tiny HUD", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "content", "api": "0.1", "adds": {"content": [{"kind": "hud", "file": "a.rhud"}]}}
```

## tiny-hudpart

It sets a value it does not have. Expected: `unknown-key`.

```js app.js
export const start = async (app) => { app.rules.on('second', (n) => { app.hud.set('tiny_count', n); app.hud.set('tiny_word', n % 2 ? 'odd' : 'even'); }); try { await app.hud.set('nothing', 1); } catch (e) { await app.store.set('refused', String(e.message)); } };
```

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-hudpart", "name": "Tiny HUD Part", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "boxed", "api": "0.1", "adds": {"hud": [{"id": "count", "file": "part.json", "at": "bottom"}], "values": {"tiny_count": 1, "tiny_word": "ready"}}, "app": "app.js", "rules": "rules.js", "access": [{"kind": "game.rules", "hooks": ["frame"]}]}
```

```json part.json
{
 "kind": "container",
 "id": "box",
 "direction": "row",
 "align": "center",
 "gap": {
  "x": 4
 },
 "margin": {
  "bottom": 26
 },
 "style": {
  "background": "rgba(0, 0, 0, 0.64)"
 },
 "children": [
  {
   "kind": "element",
   "id": "heart",
   "element": {
    "type": "sprite",
    "file": "hud-key-icon",
    "box": {
     "w": 8,
     "h": 8
    }
   }
  },
  {
   "kind": "element",
   "id": "number",
   "element": {
    "type": "text",
    "value": {
     "from": "data",
     "expr": "tiny_count"
    },
    "face": {
     "from": "font",
     "family": "game",
     "size": 16
    },
    "color": "#f8f8f8",
    "stroke": {
     "width": 1.4,
     "color": "#000000"
    }
   },
   "scale": 0.6
  },
  {
   "kind": "element",
   "id": "word",
   "element": {
    "type": "text",
    "value": "{tiny_word}, {life_current}",
    "face": {
     "from": "font",
     "family": "game",
     "size": 16
    },
    "color": "#f8d048",
    "stroke": {
     "width": 1.4,
     "color": "#000000"
    }
   },
   "scale": 0.6
  }
 ]
}
```

```js rules.js
defineRules({ frame: ({ memory, tell }) => { memory.n = (memory.n ?? 0) + 1; if (memory.n % 60 === 0) tell('second', memory.n / 60); } });
```

## tiny-needs

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-needs", "name": "Tiny Needs", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "content", "api": "0.1", "adds": {}, "needs": [{"id": "tiny-setting", "version": "1.0.0"}]}
```

## tiny-online

```js app.js
export const start = async (app) => { const out = {}; const t = async (k, a, o) => { try { const r = await app.net.fetch(a, o); out[k] = r.status + ' ' + r.bytes.length + ' ' + r.text().slice(0, 20); } catch (e) { out[k] = 'refused: ' + e.message; } }; await t('allowed', 'https://example.com/'); await t('other', 'https://example.org/'); await t('plain', 'http://example.com/'); await t('home', 'https://localhost/'); await t('method', 'https://example.com/', { method: 'TRACE' }); await app.store.set('net', out); };
```

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-online", "name": "Tiny Online", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "boxed", "api": "0.1", "adds": {}, "app": "app.js", "access": [{"kind": "net", "hosts": ["example.com"], "why": "To try one address."}]}
```

## tiny-section

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-section", "name": "Tiny Section", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "boxed", "api": "0.1", "adds": {"pages": [{"id": "one", "title": "Tiny first page", "as": "page", "script": "one.js"}, {"id": "two", "title": "Tiny second page", "as": "page", "script": "two.js"}]}}
```

```js one.js
export const draw = (page) => { page.root.textContent = 'tiny page one'; };
```

```js two.js
export const draw = (page) => { const c = document.createElement('canvas'); const gl = c.getContext('webgl2'); page.root.textContent = 'tiny page two, 3D ' + (gl ? 'yes' : 'no'); page.root.append(c); };
```

## tiny-setting

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-setting", "name": "Tiny Setting", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "content", "api": "0.1", "adds": {"settings": [{"key": "on", "label": "Tiny switch", "control": {"kind": "switch"}, "initial": true, "page": "gameplay"}, {"key": "many", "label": "Tiny range", "control": {"kind": "range", "min": 1, "max": 9}, "initial": 3, "page": "audio"}, {"key": "which", "label": "Tiny choice", "control": {"kind": "choice", "options": [{"value": "a", "label": "A"}, {"value": "b", "label": "B"}]}, "initial": "a", "page": "hud"}]}}
```

## tiny-store

```js app.js
export const start = async (app) => { const n = ((await app.store.get('starts')) ?? 0) + 1; await app.store.set('starts', n); await app.store.set('word', app.text('hello', { n })); await app.notify(app.text('hello', { n })); app.log('tiny-store start ' + n); };
```

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-store", "name": "Tiny Store", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "boxed", "api": "0.1", "adds": {}, "app": "app.js", "texts": ["en", "de"]}
```

```json texts/de.json
{"hello": "Hallo Nummer {n}"}
```

```json texts/en.json
{"hello": "Hello number {n}"}
```

## tiny-window

```js app.js
export const start = async (app) => { app.pages.on('win', async (v) => { await app.store.set('heard', v); await app.pages.send('win', { back: v }); }); };
```

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-window", "name": "Tiny Window", "author": "Test", "version": "1.0.0", "license": "CC0-1.0", "description": "A tiny test mod.", "level": "boxed", "api": "0.1", "adds": {"pages": [{"id": "win", "title": "Tiny window", "as": "window", "script": "win.js"}]}, "app": "app.js"}
```

```js win.js
export const draw = (page) => { let n = 0; page.root.textContent = 'waiting'; page.on?.((v) => { n += 1; page.root.textContent = 'app says ' + JSON.stringify(v); }); page.send('hello'); };
```
