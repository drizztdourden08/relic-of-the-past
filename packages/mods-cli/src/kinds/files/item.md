<!-- @layer packages @kind doc -->
# Kind: item

An item with a picture and a line of your own, in a chest in a new room. Whoever has it loses nothing in a fall.

The command `new` makes `items/charm.png` from the drawing. After a change of the drawing run `rotp-mod draw .drawings/items/charm.txt --out items/charm.png`.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "A charm against the harm of a fall.",
  "level": "boxed",
  "api": "0.1",
  "adds": {},
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["found", "fall"] }],
  "items": ["charm"],
  "lines": ["en", "de"],
  "rooms": ["cellar"]
}
```

```json items/charm.json
{ "says": "charm" }
```

```json rooms/cellar.json
{
  "like": "0x119",
  "door": 93,
  "chests": [{ "at": [30, 46], "item": "charm" }]
}
```

```json lines/en.json
{
  "charm": ["You found the feather charm!", "No fall can hurt you now."]
}
```

```json lines/de.json
{
  "charm": ["Du hast den Federstein gefunden!", "Kein Sturz tut dir mehr weh."]
}
```

```js rules.js
defineRules({
  found: ({ game, memory }, item) => {
    if (game.itemOf(item) === 'charm') memory.charm = true;
  },
  fall: ({ memory }, loss) => (memory.charm ? 0 : loss),
});
```

```text .drawings/items/charm.txt
k #202030
y #c8a040
w #f0ffff
g #48c0b0
G #207878

................
.....yyyyyy.....
....y......y....
...y........y...
...y........y...
...y........y...
....y......y....
.....yykkyy.....
.....kggggk.....
....kgwwgggk....
...kgwwggggGk...
...kgwgggggGk...
...kggggggGGk...
....kggggGGk....
.....kGGGGk.....
......kkkk......
```
