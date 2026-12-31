<!-- @layer packages @kind doc -->
# HUD pieces

A small display over the HUD of the player.

{{fields adds.hud}}

{{fields adds.values}}

The file holds one node: a container with children, or one element. It is the format of the HUD layouts of the app. Lengths are pixels of the game, and the picture of the game is 224 of them high.

```json
{
  "kind": "container",
  "id": "box",
  "direction": "row",
  "align": "center",
  "gap": { "x": 3 },
  "margin": { "top": 40, "left": 6 },
  "children": [
    { "kind": "element", "id": "picture", "element": { "type": "sprite", "file": "hud-key-icon", "box": { "w": 8, "h": 8 } } },
    {
      "kind": "element",
      "id": "number",
      "element": {
        "type": "text",
        "value": { "from": "data", "expr": "my_count" },
        "face": { "from": "font", "family": "game", "size": 8 },
        "color": "#f8f8f8"
      },
      "visible": { "from": "data", "expr": "my_count > 0" }
    }
  ]
}
```

- Every node needs an `id` of its own inside the piece: letters, digits, `_` and `-`.
- `at` in `mod.json` puts the piece into a part of the picture. Move it from there with `margin`.
- A value that is not a plain number is `{ "from": "data", "expr": "<expression>" }`. An expression has numbers, names, `+ - * / %`, `== != < > <= >=`, `and or not`, `a ? b : c`, brackets, and functions such as `floor`, `round`, `min` and `max`. `random` is refused.
- A text may also be written as words with gaps: `"value": "{my_word} {my_count}"`.
- Names in expressions are your `adds.values` and the values of the HUD. The most used ones: `life_current` and `life_max` in eighths of a heart, `magic_current` from 0 to 128, `rupee_current`, `bomb_current`, `arrow_current`, `key_current`. `rotp-mod list hud-values` prints all.
- `file` of a `"sprite"` is a name from `rotp-mod list hud-pictures`. The app takes the picture out of the player's own game file.

Change a value in `app.js` with `app.hud.set('my_count', 3)`. To show something from the game, let a rule `tell` it to `app.js`. The example of the kind `hud-piece` does that.

## Types of a HUD piece

The exact shape. `Value` is a number or an expression. Leave out what is named here without a definition: it belongs to the menu, the map and the moving parts of a whole HUD.

{{hud-types}}
