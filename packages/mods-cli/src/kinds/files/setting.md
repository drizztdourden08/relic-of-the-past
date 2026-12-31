<!-- @layer packages @kind doc -->
# Kind: setting

Two rows in the settings, read by a rule. The player chooses how much health comes back and how often.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "Gives health back while you play.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "settings": [
      {
        "key": "on",
        "label": "healing",
        "description": "healing-more",
        "control": { "kind": "switch" },
        "initial": true,
        "page": "gameplay"
      },
      {
        "key": "seconds",
        "label": "seconds",
        "control": { "kind": "range", "min": 5, "max": 60, "step": 5 },
        "initial": 20,
        "page": "gameplay"
      }
    ]
  },
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["frame"] }],
  "texts": ["en", "de"]
}
```

```js rules.js
const FRAMES_IN_A_SECOND = 60;
const HALF_A_HEART = 4;

defineRules({
  frame: ({ game, memory, settings }) => {
    if (!settings.on || !game.inPlay) return;
    memory.frames = (memory.frames ?? 0) + 1;
    if (memory.frames < settings.seconds * FRAMES_IN_A_SECOND) return;
    memory.frames = 0;
    game.heal(HALF_A_HEART);
  },
});
```

```json texts/en.json
{
  "healing": "Heal while you play",
  "healing-more": "Half a heart comes back after a while",
  "seconds": "Seconds between two half hearts"
}
```

```json texts/de.json
{
  "healing": "Beim Spielen heilen",
  "healing-more": "Nach einer Weile kommt ein halbes Herz zurück",
  "seconds": "Sekunden zwischen zwei halben Herzen"
}
```
