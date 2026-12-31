<!-- @layer packages @kind doc -->
# Kind: window

A window beside the game that counts defeated enemies. The rule counts, `app.js` passes the number on, the window shows it. A command opens the window.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "A window that counts defeated enemies.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "pages": [{ "id": "count", "title": "title", "as": "window", "script": "count.js" }],
    "actions": [{ "id": "open", "label": "open", "icon": "trophy", "opens": "count", "in": ["menu"] }]
  },
  "app": "app.js",
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["killed", "opened"] }],
  "texts": ["en", "de"]
}
```

```js rules.js
const THROWN_THING = 0xec;

defineRules({
  killed: ({ memory, tell }, type) => {
    if (type === THROWN_THING) return;
    memory.defeated = (memory.defeated ?? 0) + 1;
    tell('defeated', memory.defeated);
  },
  opened: ({ memory, tell }) => {
    tell('defeated', memory.defeated ?? 0);
  },
});
```

```js app.js
/** @param {ModApp} app */
export const start = (app) => {
  app.rules.on('defeated', (count) => app.pages.send('count', count));
};
```

```js count.js
/** @param {ModPage} page */
export const draw = (page) => {
  const number = document.createElement('h1');
  number.textContent = '0';
  const words = document.createElement('p');
  words.textContent = page.text('defeated');
  page.root.append(number, words);

  page.on((count) => { number.textContent = String(count); });
};
```

```json texts/en.json
{
  "title": "Defeated enemies",
  "open": "Open the counter",
  "defeated": "enemies defeated in this save"
}
```

```json texts/de.json
{
  "title": "Besiegte Gegner",
  "open": "Zähler öffnen",
  "defeated": "besiegte Gegner in diesem Spielstand"
}
```
