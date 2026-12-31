<!-- @layer packages @kind doc -->
# Rules in the game

The script that changes the game while it runs.

Name the script in `rules`, and name each event you answer in `access`:

```json
{
  "level": "boxed",
  "rules": "rules.js",
  "access": [{ "kind": "game.rules", "hooks": ["frame", "hurt"] }]
}
```

```js
defineRules({
  frame: ({ game, memory }) => {
    if (!game.inPlay) return;
    memory.frames = (memory.frames ?? 0) + 1;
    if (memory.frames % 600 === 0) game.heal(8);
  },
  hurt: (_, loss) => Math.floor(loss / 2),
});
```

The script calls `defineRules` once with one object. The name of each function is an event. An event that is missing in `hooks` is never called. An event in `hooks` without a function does nothing.

Every rule is called as `rule(context, value, about)`:

- `context` holds `game`, `ram`, `random`, `tell`, `memory` and `settings`. Take what you need: `({ game, memory }) => ...`.
- `value` is the number the event is about. `about` says more. The topic "Events" names both for each event.
- The returned number stands in for `value`. Return nothing to leave it as it is. The game rounds the answer down to a whole number and brings it into the allowed range.

## What the script can use

Plain JavaScript of the year 2023: `Math`, `JSON`, `Map`, `Set`, texts, lists, typed lists, `BigInt`, regular expressions. The script is no module: no `import`, no `export`.

There is no `Date`, no clock, no `setTimeout`, no `fetch`, no `console`, no `document`, no `Intl`, no `eval`. Nothing waits: a rule answers at once. For a pause, count frames. 60 frames are one second.

## Memory that stays

A plain variable at the top of the script lives until the player loads a save or a state, then the script begins again from the top. Only `memory` comes back with the save:

- Everything the mod has to know later goes into `memory`: counters, flags, what the player got.
- It begins as `{}`. Write `memory.count = (memory.count ?? 0) + 1`.
- It belongs to the moment. When the player loads an old state, the old `memory` comes back with it.
- Plain data only, {{limit note}} as JSON at most. More stops the mod.

## Moves

`game.give`, `game.say`, `game.spawn` and `game.openDoor` are wishes. The game does them right after the event `frame`, and drops them when the player is not free at that moment: in a menu, a scene, a text box. So ask first, and note what is still to do:

```js
defineRules({
  killed: ({ memory }) => { memory.gifts = (memory.gifts ?? 0) + 1; },
  frame: ({ game, memory }) => {
    if (!memory.gifts || !game.free) return;
    memory.gifts -= 1;
    game.give(0x34);
  },
});
```

One gift for each frame is right here, because the scene of the first one makes the player busy.

`game.heal` and `ram.write` work at once, in every event.

## Steps

The box counts steps: each turn of a loop and each call of a function is one, and large copies cost by their length. One mod has {{limit steps}} steps for all events of one frame. One more and the mod is stopped until it starts again. Reading all 16 sprites in every frame costs some hundred steps. Reading the whole memory byte by byte is too much: take `ram.bytes`.

A rule that throws is stopped too, with its message in the Mods Manager. The game goes on without the mod.

## Several mods

When two mods answer the same event, the second gets the answer of the first as its `value`. The order is the order in the Mods Manager, the lowest mod has the last word. Only the event `sprite` asks one mod alone, the lowest one that wants that type.
