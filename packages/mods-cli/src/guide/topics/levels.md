<!-- @layer packages @kind doc -->
# The three levels

How much a mod may do, and what the player is asked for it.

The field `level` of `mod.json` is one of these:

| Level | What it holds | What the player reads |
|---|---|---|
| `"content"` | No code: colours, HUD pieces and rooms, people, enemies, items and tables, and packs with sprites, music, names, a HUD, a language or a character | It has no code |
| `"boxed"` | All of that, and code in closed boxes: `app.js`, pages, commands, `rules.js` | It has code in a closed box, plus every entry of `access` in plain words |
| `"full"` | Code without a box | This level is planned. Version {{api}} of the calls refuses it |

Take `"content"` when there is no script. A `"content"` mod with `app`, `rules`, `access`, `adds.pages` or `adds.actions` is refused.

A closed box means:

- No files, no other programs, no account, no save files of the player.
- No internet, except through `app.net.fetch` to hosts the player allowed. `fetch`, `WebSocket`, pictures and scripts from the web do nothing.
- No other mod and nothing of the app itself.
- A box that fails or hangs is stopped. The game and the other mods go on.

The entries of `access`:

| Entry | The player reads |
|---|---|
| `{ "kind": "game.rules", "hooks": ["frame"] }` | Changes your game while you play |
| `{ "kind": "net", "hosts": ["api.example.com"], "why": "To read the list." }` | Goes online, only to these hosts, and the reason |
| `{ "kind": "net.any", "why": "To open any feed you type in." }` | Goes online anywhere. The player has to agree with a tick |

A new version that asks for more than the player allowed stays off until the player agrees. So ask for what you use and no more.
