<!-- @layer packages @kind doc -->
# Kind: shop

A new room with a seller of your own: an offer, a price from a setting, paying, and a line of thanks.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "A new room with a seller of bombs.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "settings": [
      {
        "key": "price",
        "label": "price",
        "control": { "kind": "choice", "options": [{ "value": "low", "label": "low" }, { "value": "high", "label": "high" }] },
        "initial": "low",
        "page": "gameplay"
      }
    ]
  },
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["frame"] }],
  "texts": ["en", "de"],
  "lines": ["en", "de"],
  "rooms": ["shop"]
}
```

```json rooms/shop.json
{
  "like": "0x119",
  "door": 93,
  "people": [{ "type": "0x35", "at": [30, 46] }]
}
```

```json texts/en.json
{ "price": "Price of the bombs", "low": "20 rupees", "high": "50 rupees" }
```

```json texts/de.json
{ "price": "Preis der Bomben", "low": "20 Rubine", "high": "50 Rubine" }
```

```json lines/en.json
{
  "offer-low": ["Three bombs for 20 rupees!", "Talk to me again and they are yours."],
  "offer-high": ["Three bombs for 50 rupees!", "Talk to me again and they are yours."],
  "sold": "A good choice. Here you are!",
  "poor": "You do not have enough rupees. Come back later.",
  "full": "You cannot carry more bombs.",
  "thanks": "That was the third time. Thank you!"
}
```

```json lines/de.json
{
  "offer-low": ["Drei Bomben für 20 Rubine!", "Sprich mich noch einmal an, dann gehören sie dir."],
  "offer-high": ["Drei Bomben für 50 Rubine!", "Sprich mich noch einmal an, dann gehören sie dir."],
  "sold": "Eine gute Wahl. Bitte sehr!",
  "poor": "Du hast nicht genug Rubine. Komm später wieder.",
  "full": "Mehr Bomben kannst du nicht tragen.",
  "thanks": "Das war das dritte Mal. Vielen Dank!"
}
```

```js rules.js
const TEXT_BOX = 14;
const BOX_WITH_TEXT = 2;
const LINE_IN_BOX = 0x1cf0;
const RUPEES = 0xf360;
const BOMBS = 0xf343;
const BOMB_SPACE = 0xf370;
const SPACES = [10, 15, 20, 25, 30, 35, 40, 50];
const THREE_BOMBS = 0x28;
const DEALS = { low: { cost: 20, offer: 'offer-low' }, high: { cost: 50, offer: 'offer-high' } };

// What the seller says to a talk. The first talk makes the offer, the next one takes it.
const answerTo = ({ game, ram, memory, settings }) => {
  const { cost, offer } = DEALS[settings.price];
  if (memory.offered !== offer) {
    memory.offered = offer;
    return offer;
  }
  if (ram.read(BOMBS) >= SPACES[ram.read(BOMB_SPACE)]) return 'full';
  if (game.rupees < cost) return 'poor';
  memory.owes = cost;
  memory.offered = null;
  return 'sold';
};

// Runs once the box is closed and the player can act.
const handOver = ({ game, ram, memory }) => {
  const cost = memory.owes;
  memory.owes = 0;
  if (game.rupees < cost) return;
  ram.write(RUPEES, game.rupees - cost, 2);
  game.give(THREE_BOMBS);
  memory.bought = (memory.bought ?? 0) + 1;
  memory.thanks = memory.bought === 3;
};

defineRules({
  frame: (context) => {
    const { game, ram, memory } = context;
    const isTalking = ram.read(0x10) === TEXT_BOX && ram.read(0x11) === BOX_WITH_TEXT;
    const hasBegun = isTalking && !memory.wasTalking;
    const wasFree = memory.wasFree;
    memory.wasTalking = isTalking;
    memory.wasFree = game.free;

    if (!game.isIn('shop')) {
      memory.offered = null;
      memory.owes = 0;
      return;
    }
    // The text of an item begins while the player is busy, a talk while he is free.
    if (hasBegun && wasFree && ram.read(LINE_IN_BOX, 2) !== game.line('thanks')) {
      ram.write(LINE_IN_BOX, game.line(answerTo(context)), 2);
      return;
    }
    if (!game.free) return;
    if (memory.owes) handOver(context);
    else if (memory.thanks) {
      memory.thanks = false;
      game.say('thanks');
    }
  },
});
```
