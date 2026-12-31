<!-- @layer packages @kind doc -->
# People of your own

A person with a picture and words of your own. The next topic is about enemies, which use the same two files.

Give the person a name, list it in `people` of `mod.json`, and write two files, `people/host.json` and `people/host.png`:

```json
{ "people": ["host"], "lines": ["en"] }
```

```json
{ "height": 24, "turns": true, "frames": 1, "says": "welcome" }
```

| Field of `people/<name>.json` | Allowed | What it is | When left out |
|---|---|---|---|
| `height` | 16, 24 or 32 | the height of one picture in pixels. It is always 16 wide | 24 |
| `turns` | `true` or `false` | `true`: four rows of pictures, one for each way the person looks | `true` |
| `frames` | 1 to 4 | how many pictures stand side by side in a row. They are shown in turn | 1 |
| `pace` | 1 to 240 | for how many frames of the game one picture stays | 16 |
| `says` | a key of `lines/en.json` | what the person says | |
| `enemy` | an object | makes it an enemy, see "Enemies of your own" | |

Write `says` or `enemy`, always one and never both.

A person stands still, turns to the player, blocks the way, and says the line when the player presses the button in front of it. Nothing can hurt it. This needs no rules, so a mod of the level `"content"` can have people.

**The picture** is a PNG:

- It is 16 pixels wide for each frame, so 32 with `"frames": 2`.
- It is as high as `height`, and four times that with `turns`. The rows are, from the top: down, up, left, right. Down looks at the player who stands below.
- 15 colours at most. Clear pixels do not count, and a pixel is clear or solid, nothing between. The game knows 32 steps of each of red, green and blue, so two colours that are nearly the same become one.
- The feet stand on the lowest row. A picture of 24 or 32 reaches up from its place.

**A picture without a paint program.** Write it as a text, one letter for each pixel, and let `rotp-mod draw .drawings/host.txt --out people/host.png` make the PNG. First comes one line for each letter with its colour, then the rows. `.` is clear, and empty lines are left out:

```text
k #201820
r #d05030

.kkkk.
krrrrk
krrrrk
.kkkk.
```

A folder that begins with a dot is not packed, so the drawing can stay beside the mod.

**Into the world.** Two ways:

- In a room of your own or one you change, see "Rooms": `"people": [{ "person": "host", "at": [30, 46] }]`. Both numbers are even.
- With a rule, while `game.free` is true: `game.place('host', game.x + 32, game.y)`. The person is gone when the player leaves the place, so put it there again in the event `room`. Note in `memory` that it is there, or a new one comes in every frame.

**Another line.** The event `talk` comes before the box opens, and its answer is the line that is said:

```js
defineRules({
  talk: ({ game, memory }, line, person) => {
    if (game.nameOf(person) !== 'host') return line;
    memory.talks = (memory.talks ?? 0) + 1;
    return memory.talks > 1 && game.rupees > 100 ? 0x20 : line;
  },
});
```

`0x20` is a line of the game here. For one of your own return `game.line('later')`. This is easier than the way in "Own lines in the text box", which is for people of the game: `talk` comes only for a talk, never for the text of an item. To sell something, answer with the line here, note in `memory` what is owed, and pay in `frame` when `game.free` is true again, as the example `shop` does.

All mods of a profile have {{limit people}} people and enemies together. Those over the limit are left out, and the log of the app names them. While the mod is off, its people are not there.
