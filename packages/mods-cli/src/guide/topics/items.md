<!-- @layer packages @kind doc -->
# Items of your own

An item with a picture and a line of your own. What it does is up to a rule.

Give the item a name, list it in `items` of `mod.json`, and write two files, `items/charm.json` and `items/charm.png`:

```json
{ "items": ["charm"], "lines": ["en"], "rules": "rules.js" }
```

```json
{ "says": "charm" }
```

- `says` is a key of `lines/en.json`: what the text box says while the player holds the item up. It is needed, and there is no other field.
- The picture is a PNG of 16 x 16 pixels with 15 colours at most beside clear. A drawing made of letters works too: `rotp-mod draw .drawings/items/charm.txt --out items/charm.png`, see "People of your own".

**How the player gets it.** Two ways:

- From a chest in a room of your own or one you change: `"chests": [{ "at": [30, 46], "item": "charm" }]`.
- From a rule: `game.give('charm')`, while `game.free` is true. In `room`, `item`, `killed`, `talk` and `found` it waits by itself.

The player holds it up with its picture and its line. By itself it does nothing more: it changes no number and does not stand in the menu of the game.

**What it does.** The event `found` comes in the moment the player gets it. Note it in `memory`, because nothing else knows that he has it, and let the other events ask for it:

```js
defineRules({
  found: ({ game, memory }, item) => {
    if (game.itemOf(item) === 'charm') memory.charm = true;
  },
  fall: ({ memory }, loss) => (memory.charm ? 0 : loss),
});
```

- `memory` goes with the save, so after an older save is loaded the item is gone as well, and its chest is shut again.
- A rule can give the same item more than once. Ask `memory` first when that is wrong.
- To show that the player has it, use a HUD piece: send the state with `tell`, see "HUD pieces".
- In a few shops of the game the line is not shown.

All mods of a profile have {{limit items}} items together. Those over the limit are left out, and the log of the app names them.
