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
  hurt: (_, loss) => Math.ceil(loss / 2),
});
```

The script calls `defineRules` once with one object. The name of each function is an event. An event that is missing in `hooks` is never called. An event in `hooks` without a function does nothing.

Every rule is called as `rule(context, value, about)`:

- `context` holds `game`, `ram`, `random`, `tell`, `memory` and `settings`. Take what you need: `({ game, memory }) => ...`.
- `value` is the number the event is about. `about` says more. The topic "Events" names both for each event.
- The returned number stands in for `value`. Return nothing to leave it as it is. The game rounds the answer down to a whole number and brings it into the allowed range.

## What the script can use

Plain JavaScript of the year 2023: `Math`, `JSON`, `Map`, `Set`, texts, lists, typed lists, `BigInt`, regular expressions. The script is no module: no `import`, no `export`.

There is no `Date`, no clock, no `setTimeout`, no `fetch`, no `console`, no `document`, no `Intl`, no `eval`. Nothing waits: a rule answers at once. For a pause, count frames. 60 frames are one second at the usual speed. No event comes while the game is paused.

## Memory that stays

A **file** is one of the three games the player keeps in the original menu, stored when the game saves. A **save state** is a picture of one moment that the player stores and loads in the app. This guide says **save** for both.

A plain variable at the top of the script lives until the player loads a save or a state, then the script begins again from the top. Only `memory` comes back with the save:

- Everything the mod has to know after a load goes into `memory`: counters, flags, what the player got. What only matters for the next second, such as the frames since the last message, may stand in a plain variable.
- On the title screen it is `{}`, and the event `frame` runs there too. So look at `game.inPlay` before you count.
- It begins as `{}` for a new file, for a file that was never saved with this mod, and when the mod is turned on for the first time. Write `memory.count = (memory.count ?? 0) + 1`.
- It belongs to the moment. When the player loads an old state, the old `memory` comes back with it. So something "once in a save" can happen again after an older save is loaded. For a gift that is right, because the gift went back too. There is no number that names a save.
- Plain data only, {{limit note}} as JSON at most. More stops the mod.

## Messages to app.js

`tell(name, value)` reaches `app.rules.on(name, run)` a moment later. A message is lost when `app.js` is not there yet or has not called `app.rules.on`, and which of the two scripts starts first is not fixed. So call `app.rules.on` at the top of `start`, before the first `await`, and send a state again from time to time instead of once:

```js
defineRules({
  frame: ({ memory, tell }) => {
    memory.frames = (memory.frames ?? 0) + 1;
    if (memory.frames % 60 === 0) tell('state', { frames: memory.frames });
  },
});
```

For something `app.js` adds up for the whole profile, such as every defeated enemy ever, tell each one at the moment it happens and add in `app.js`:

```js
defineRules({
  killed: ({ tell }) => tell('defeated', 1),
});
```

Then a loaded save does not count anything twice. Do not work it out from a counter in `memory`: that counter jumps back when the player loads an older save.

## Moves

`game.give`, `game.say`, `game.spawn`, `game.openDoor`, `game.enter` and `game.place` are wishes. The game does them when the player is free: not in a menu, a scene or a text box. When that is depends on the event:

- In `room`, `item`, `killed`, `talk` and `found` a wish waits until he is free. The game does them one after the other, each when the one before is over. A person can say a line and give something after it, all in one call of `talk`.
- In all other events, also `frame`, the game does a wish at the end of the same frame, and drops it when he is not free then. So ask `game.free` first.

```js
defineRules({
  killed: ({ game, memory }, type) => {
    if (type === 0xec) return;
    memory.defeated = (memory.defeated ?? 0) + 1;
    if (memory.defeated % 10 === 0) game.give(0x34);
  },
  hurt: ({ memory }) => { memory.isHurt = true; },
  frame: ({ game, memory }) => {
    if (!memory.isHurt || !game.free) return;
    memory.isHurt = false;
    game.spawn(0xd8, game.x + 24, game.y);
  },
});
```

A wish that waits is not part of a save state. What must not get lost, such as the reward of a task, goes into `memory` first, and `frame` gives it when `game.free` is true. The example `quest` shows it.

{{limit waiting}} at most for all mods together. What is too much is left out, and the log of the app names the mod.

`game.give` has no answer. A bottle is lost when the player has four already, also empty ones, so look at the four bottles in memory first, see "Items" and "Places in memory".

What happens after a call of `game.give` or `game.say`, frame by frame:

| Frame | `game.give(0x28)` | `game.say('hello')` |
|---|---|---|
| the same | The rule `frame` ends. The scene begins, and the event `item` is called. For an item of your own `found` comes first and `item` after it. Bombs, arrows and tools are the player's at once | The box opens |
| the next | `game.free` is false. `game.inPlay` stays true | `game.free` and `game.inPlay` are false, `0x10` is 14 and `0x11` is 2 |
| about 95 later | Most items open a text box now, which sets `game.inPlay` to false. Rupees open none: they are counted now, and the player is free | |
| after the box | `game.free` is true one frame after `game.inPlay` | Both are true |

So in `frame` a line after a gift waits for `game.free` too. In an event whose wishes wait, write `game.give(0x28)` and then `game.say('hello')`, and the game does the one after the other.

When two mods ask for something in the same `frame`, the second wish is lost, and no rule can see that beforehand. It is rare.

When the player is defeated and goes on without loading, `memory` goes on as it is, as the rupees do.

`game.heal` and `ram.write` work at once, in every event.

## Steps

The box counts steps: each turn of a loop and each call of a function is one, and large copies cost by their length. One mod has {{limit steps}} steps for all events of one frame. One more and the mod is stopped until it starts again. Reading all 16 sprites in every frame costs some hundred steps. Reading the whole memory byte by byte is too much: take `ram.bytes`.

A rule that throws is stopped too, with its message in the Mods Manager. The game goes on without the mod.

## Several mods

When two mods answer the same event, the second gets the answer of the first as its `value`. The order is the order in the Mods Manager, the lowest mod has the last word. Only the event `sprite` asks one mod alone, the lowest one that wants that type.
