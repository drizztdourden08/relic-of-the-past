<!-- @layer packages @kind doc -->
# Kind: hud-piece

A small piece over the HUD that shows how long you play. The rule counts the seconds, `app.js` hands them to the piece.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "Shows the time you played in this save.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "hud": [{ "id": "time", "file": "hud/time.json", "at": "bottom" }],
    "values": { "my_minutes": 0, "my_seconds": 0 }
  },
  "app": "app.js",
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["frame"] }]
}
```

```json hud/time.json
{
  "kind": "container",
  "id": "box",
  "direction": "row",
  "align": "center",
  "gap": { "x": 1 },
  "margin": { "bottom": 6 },
  "padding": { "top": 1, "right": 4, "bottom": 1, "left": 4 },
  "style": { "background": "rgba(0, 0, 0, 0.6)", "radius": 3 },
  "children": [
    {
      "kind": "element",
      "id": "minutes",
      "element": {
        "type": "text",
        "value": { "from": "data", "expr": "my_minutes" },
        "face": { "from": "font", "family": "game", "size": 8 },
        "color": "#f8f8f8"
      }
    },
    {
      "kind": "element",
      "id": "colon",
      "element": {
        "type": "text",
        "value": ":",
        "face": { "from": "font", "family": "game", "size": 8 },
        "color": "#f8f8f8"
      }
    },
    {
      "kind": "element",
      "id": "seconds",
      "element": {
        "type": "text",
        "value": { "from": "data", "expr": "my_seconds" },
        "format": { "digits": 2, "pad": "zero" },
        "face": { "from": "font", "family": "game", "size": 8 },
        "color": "#f8f8f8"
      }
    }
  ]
}
```

```js rules.js
const FRAMES_IN_A_SECOND = 60;

defineRules({
  frame: ({ game, memory, tell }) => {
    if (!game.inPlay) return;
    memory.frames = (memory.frames ?? 0) + 1;
    if (memory.frames % FRAMES_IN_A_SECOND === 0) tell('seconds', memory.frames / FRAMES_IN_A_SECOND);
  },
});
```

```js app.js
const SECONDS_IN_A_MINUTE = 60;

/** @param {ModApp} app */
export const start = (app) => {
  app.rules.on('seconds', async (seconds) => {
    await app.hud.set('my_minutes', Math.floor(seconds / SECONDS_IN_A_MINUTE));
    await app.hud.set('my_seconds', seconds % SECONDS_IN_A_MINUTE);
  });
};
```
