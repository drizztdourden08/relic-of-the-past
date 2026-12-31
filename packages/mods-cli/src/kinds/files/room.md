<!-- @layer packages @kind doc -->
# Kind: room

A new room behind a door outdoors, with a chest and a person who says lines of your own.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "A new room with a chest and a host.",
  "level": "boxed",
  "api": "0.1",
  "adds": {},
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["frame"] }],
  "lines": ["en", "de"],
  "rooms": ["parlour"]
}
```

```json rooms/parlour.json
{
  "like": "0x119",
  "door": 93,
  "people": [{ "type": "0x35", "at": [30, 46] }],
  "chests": [{ "at": [40, 42], "item": "0x36" }]
}
```

```json lines/en.json
{
  "welcome": ["Come in!", "The chest over there is for you."],
  "again": "Nice to see you again."
}
```

```json lines/de.json
{
  "welcome": ["Komm herein!", "Die Truhe dort ist für dich."],
  "again": "Schön, dich wieder zu sehen."
}
```

```js rules.js
const TEXT_BOX = 14;
const BOX_WITH_TEXT = 2;

defineRules({
  frame: ({ game, ram, memory }) => {
    const isTalking = ram.read(0x10) === TEXT_BOX && ram.read(0x11) === BOX_WITH_TEXT;
    const hasBegun = isTalking && !memory.wasTalking;
    memory.wasTalking = isTalking;
    if (!hasBegun || !game.isIn('parlour')) return;
    ram.write(0x1cf0, game.line(memory.isKnown ? 'again' : 'welcome'), 2);
    memory.isKnown = true;
  },
});
```
