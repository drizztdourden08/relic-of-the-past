<!-- @layer packages @kind doc -->
# Enemies of your own

An enemy with a picture of your own. The two files, the picture and the ways into the world are those of "People of your own".

In `people/<name>.json` write `enemy` in the place of `says`:

```json
{
  "height": 16,
  "turns": false,
  "frames": 2,
  "enemy": { "moves": "follows", "speed": 10, "health": 4, "harm": "little", "drops": "hearts" }
}
```

| Field of `enemy` | Allowed | What it is | When left out |
|---|---|---|---|
| `moves` | `"stays"`, `"wanders"`, `"follows"` | `"follows"` goes to the player while he is nearer than 112 pixels, across and down each for itself, on the same floor, and wanders when he is not | `"wanders"` |
| `speed` | 0 to 40 | sixteenths of a pixel for each frame. 16 is one pixel in every frame | 8 |
| `health` | 1 to 240 | the first sword takes 4 in two blows and 8 in four | 4 |
| `harm` | `"none"`, `"little"`, `"some"`, `"much"`, `"great"` | what its touch takes from the player. A better mail makes it less, as with every enemy | `"some"` |
| `drops` | `"nothing"`, `"hearts"`, `"rupees"`, `"magic"`, `"bombs"`, `"arrows"`, `"mixed"`, `"rich"` | what it can leave behind. It leaves something often, not every time | `"nothing"` |

`{}` is an enemy too, with all the values of the last column.

- It takes blows like a common soldier. Fire burns it away, the ice rod only hurts it, the boomerang and the hookshot stun it. It falls when a blow knocks it over the edge of a pit, and does not walk in by itself.
- A wall stops it. It does not look for a way around.
- While it is hit or frozen, the game shows it in other colours for a moment.
- Leave some room around the way in. One that follows is at the player at once when it stands nearer than 112 pixels, which are 14 tiles.
- An enemy in a room is there again each time the player comes in.

**With rules.** Every person and enemy of a mod is a sprite of the type 0x03. So the events `harm`, `killed` and `sprite` work for them, and `game.spawn` does not. Which one it is tells `game.nameAt`:

```js
defineRules({
  killed: ({ game, memory }, type, at) => {
    if (game.nameAt(at) === 'blot') memory.blots = (memory.blots ?? 0) + 1;
  },
});
```

**Gone for good.** The room brings its people and enemies anew each time. To keep one away, note it in `memory`, and call `game.remove('blot')` in the event `frame`, before any question for `game.free` or `game.inPlay`. Then it is gone before the picture of the room gets light. The event `room` comes too late for that: the enemy would be seen for a moment. The example `quest` does it.

An answer of the event `harm` cannot burn or freeze.

The game holds 16 sprites at once, together with what enemies leave and throw. Three or four enemies in a room are plenty.
