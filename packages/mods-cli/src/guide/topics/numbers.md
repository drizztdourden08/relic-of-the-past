<!-- @layer packages @kind doc -->
# Numbers of the game

Items, drops, buttons, sprites and places in memory.

## Items

For `game.give`, and the numbers in the events `item` and `chest`. The things that belong to the end of a dungeon start its last scene and are best left alone.

{{numbers items}}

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

## Places in memory

For `ram.read` and `ram.write`. Two bytes stand with the low one first, so read them with `ram.read(at, 2)`.

{{numbers places}}

The places above are safe to read at any time. Write only while `game.inPlay` is true. There are many more places, and a wrong write can end the game or spoil a save, so keep a copy of a save while you try.

## Rooms, songs and lines

A room has a number from 0 to 0x127, an entrance from 0 to 0x84, a song from 1 to 31. To learn the number of a room, send `game.room` to `app.js` with `tell` and write it with `app.log`.
