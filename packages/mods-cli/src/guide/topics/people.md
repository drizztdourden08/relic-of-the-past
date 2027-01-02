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

**A picture without a paint program.** Write it as a text, one letter for each pixel, and let `rotp-mod draw .drawings/people/host.txt --out people/host.png` make the PNG. First comes one line for each letter with its colour, then the rows. `.` is clear, and empty lines are left out:

```text
k #201820
r #d05030

.kkkk.
krrrrk
krrrrk
.kkkk.
```

The line `mirror 24` repeats the 24 rows before it, turned from left to right. So the row of pictures for "right" can come from the one for "left". This works only with one frame, because it turns the whole row.

To look at the small picture, make a large one beside it: `rotp-mod draw .drawings/people/host.txt --out .drawings/look.png --scale 12`.

A folder that begins with a dot is not packed, so the drawing can stay beside the mod.

**Into the world.** Two ways:

- In a room of your own or one you change, see "Rooms": `"people": [{ "person": "host", "at": [30, 46] }]`. Both numbers are even.
- With a rule: `game.place('host', x, y)` in pixels of the world, the top left corner of the 16 by 16 pixels it stands on. In a room the tile `[30, 46]` is `(game.x & ~511) + 30 * 8` and `(game.y & ~511) + 46 * 8`. The person is gone when the player leaves the place, so do it in the event `room`, which comes each time he arrives. There the wish waits until he is free. In `frame` a new one would come in every frame.
- `game.remove('host')` takes it away again, see "Gone for good" in "Enemies of your own".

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

`0x20` is a line of the game here. For one of your own return `game.line('later')`. This is easier than the way in "Own lines in the text box", which is for people of the game: `talk` comes only for a talk, never for the text of an item.

**A person who sells or gives.** What a rule asks for in `talk`, such as `game.give`, waits until the player has read the line. So the whole deal stands in one place:

```js
const RUPEES = 0xf360;
const TEN_ARROWS = 0x44;
const PRICE = 20;

defineRules({
  talk: ({ game, ram, memory }, line, person) => {
    if (game.nameOf(person) !== 'host') return line;
    if (!memory.offered) {
      memory.offered = true;
      return line;
    }
    memory.offered = false;
    if (game.rupees < PRICE) return 0x20;
    ram.write(RUPEES, game.rupees - PRICE, 2);
    game.give(TEN_ARROWS);
    return 0x20;
  },
});
```

The line in the file of the person makes the offer. In the place of `0x20` return `game.line('poor')` and `game.line('sold')`. Set `memory.offered` back in the event `room`, so that every visit begins with the offer.

All mods of a profile have {{limit people}} people and enemies together. Each has its own 15 colours. Three different ones were tried in one room. Those over the limit are left out, and the log of the app names them. While the mod is off, its people are not there.
