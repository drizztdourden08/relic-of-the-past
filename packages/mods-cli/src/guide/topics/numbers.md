<!-- @layer packages @kind doc -->
# Numbers of the game

Items, drops, buttons, sprites and places in memory.

## Items

The bottles 0x16, 0x2b, 0x2c, 0x2d, 0x3c, 0x3d and 0x48 go to the first of the four places that has no bottle. When all four are taken, the item is lost, also when a bottle is empty. 0x2e, 0x2f and 0x30 fill the first empty bottle, and are lost without one.

For `game.give`, and the numbers in the events `item` and `chest`. The things that belong to the end of a dungeon start its last scene and are best left alone.

{{numbers items}}

Bombs and arrows over the space the player has are lost, see "Places in memory". A seed or a setting of the app can give other space than the numbers there. Rupees and hearts over the limit are lost too.

## Drops

For the event `drop`.

{{numbers drops}}

## Buttons

For the event `pad`. Held buttons are the sum of their bits. `(buttons & 0x100) !== 0` is true while A is held. `buttons | 0x100` holds A, `buttons & ~0x100` lets it go.

{{numbers buttons}}

## Sprites

A sprite is anything that moves by itself: enemies, people, things to pick up. It has a type from 0 to 0xf2. `game.spawn` refuses these types, because they only work in the scene they were made for: {{list refused-sprites}}. The types from 0xd8 to 0xe3 are the drops above.

The type 0xec is a pot, a bush or a stone the player throws.

`rotp-mod list sprites` prints the sprites with their types and palettes, for example `target-green-soldier` with the type 0x42. A sprite without a type is a part of a scene or belongs to the player.

To see which types are in play, write them to the log:

```js
defineRules({
  frame: ({ ram, tell, memory }) => {
    memory.frames = (memory.frames ?? 0) + 1;
    if (memory.frames % 60 !== 0) return;
    const inPlay = [];
    for (let at = 0; at < 16; at += 1) {
      if (ram.read(0xdd0 + at) === 9) inPlay.push(ram.read(0xe20 + at));
    }
    tell('sprites', inPlay);
  },
});
```

The game holds 16 sprites at once. Their data stands in lists of 16 entries: add the place of the sprite, 0 to 15, to the address.

{{numbers sprite-places}}

**A sprite that is slower.** The game sets the speeds of most sprites again and again, so a halved speed does not stay. Put the sprite back half of its way instead, after the game moved it. It does not flicker:

```js
const SLOW_TYPE = 0x42;
const LISTS = [{ low: 0xd10, high: 0xd30 }, { low: 0xd00, high: 0xd20 }];
const MOST_STEP = 16;
const before = new Map();

defineRules({
  frame: ({ ram }) => {
    for (let at = 0; at < 16; at += 1) {
      const isSlow = ram.read(0xdd0 + at) === 9 && ram.read(0xe20 + at) === SLOW_TYPE;
      for (const { low, high } of LISTS) {
        const key = low + at;
        const now = ram.read(low + at) | (ram.read(high + at) << 8);
        const was = before.get(key);
        const step = was === undefined ? 0 : now - Math.floor(was);
        if (!isSlow) {
          before.delete(key);
          continue;
        }
        if (was === undefined || Math.abs(step) > MOST_STEP) {
          before.set(key, now);
          continue;
        }
        const next = was + step / 2;
        before.set(key, next);
        ram.write(low + at, Math.floor(next) & 0xff);
        ram.write(high + at, Math.floor(next) >> 8);
      }
    }
  },
});
```

`before` may be a plain variable here, because nothing is lost when it begins again.

**Every enemy leaves a heart.** `killed` comes first, then the enemy fades, then it leaves something or nothing. So wait until its place among the sprites is empty. When it is in play again, it holds the drop:

```js
const HEART = 0xd8;
const THROWN_THING = 0xec;
const dying = new Map();

const wordAt = (ram, low, high) => ram.read(low) | (ram.read(high) << 8);

defineRules({
  killed: ({ ram }, type, at) => {
    if (type === THROWN_THING) return;
    dying.set(at, { x: wordAt(ram, 0xd10 + at, 0xd30 + at), y: wordAt(ram, 0xd00 + at, 0xd20 + at) });
  },
  drop: () => HEART,
  frame: ({ game, ram }) => {
    for (const [at, { x, y }] of dying) {
      const state = ram.read(0xdd0 + at);
      if (state === 6 || state === 7) continue;
      if (state === 0 && !game.free) continue;
      dying.delete(at);
      if (state === 0) game.spawn(HEART, x, y);
    }
  },
  room: () => dying.clear(),
});
```

**Rupees without a scene.** `game.give` stops the player for its scene. For small sums write the number: `ram.write(0xf360, Math.min(game.rupees + 5, 999), 2)`.

## Places in memory

For `ram.read` and `ram.write`. Two bytes stand with the low one first, so read them with `ram.read(at, 2)`.

{{numbers places}}

The places above are safe to read at any time. Write to them only while `game.inPlay` is true. The check does not look at that. There are many more places, and a wrong write can end the game or spoil a save, so keep a copy of a save while you try.

## Rooms and songs

A room has a number from 0 to 0x127. 0x128 is a shop the app can add, and 0x129 to 0x13f are new rooms of mods. An entrance has a number from 0 to 0x85, a song one from 1 to 31. `rotp-mod list songs` names them. To learn the number of a room, send `game.room` to `app.js` with `tell` and write it with `app.log`.
