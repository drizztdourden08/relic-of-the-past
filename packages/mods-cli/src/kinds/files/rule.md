<!-- @layer packages @kind doc -->
# Kind: rule

Three small changes of the game: half the harm, a gift of rupees for every tenth enemy, and cheaper shops.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "Half the harm, rupees for enemies, cheaper shops.",
  "level": "boxed",
  "api": "0.1",
  "adds": {},
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["hurt", "fall", "killed", "frame", "shop", "price"] }]
}
```

```js rules.js
const TWENTY_RUPEES = 0x36;
const THROWN_THING = 0xec;
const ENEMIES_FOR_A_GIFT = 10;

defineRules({
  hurt: (_, loss) => Math.ceil(loss / 2),
  fall: (_, loss) => Math.ceil(loss / 2),

  killed: ({ memory }, type) => {
    if (type === THROWN_THING) return;
    memory.defeated = (memory.defeated ?? 0) + 1;
    if (memory.defeated % ENEMIES_FOR_A_GIFT === 0) memory.gifts = (memory.gifts ?? 0) + 1;
  },

  frame: ({ game, memory }) => {
    if (!memory.gifts || !game.free) return;
    memory.gifts -= 1;
    game.give(TWENTY_RUPEES);
  },

  shop: (_, price) => Math.floor(price / 2),
  price: (_, price) => Math.floor(price / 2),
});
```
