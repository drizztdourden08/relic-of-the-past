<!-- @layer packages @kind doc -->
# Own lines in the text box

Words of your own, said by the game.

Write a file `lines/<language>.json` for each language, and name the languages in `lines` of `mod.json`. English is a must. A rule shows the lines, or a person or an item of your own says one, so `rules`, `people` or `items` is needed too:

```json
{ "rules": "rules.js", "lines": ["en", "de"] }
```

A line is one text, or a list of pages. The player presses a button between two pages:

```json
{
  "hello": "Good day!",
  "story": ["This house stood empty for a long time.", "Then I came with my chickens."]
}
```

- A key is made of small letters, digits and `-`, a letter first.
- The game breaks the text into rows by itself. Three rows are visible, and a longer text scrolls. A line break in the text is not allowed.
- {{limit line}} for one line.
- A key of another language has to stand in `lines/en.json`. A line that is missing in a language is shown in English.
- Letters with accents work for the languages of the app. For Japanese write `lines/ja.json`. Without it the English line is shown in capitals, and the check names the signs that are missing there.
- The font has few free places for the letters and signs the game does not have. The three rows of one box can show 29 different ones in a US game and 16 in a European one. A sign such as `:`, `;` or `%` takes one of these places as soon as any line of a mod uses it. A letter that finds no place is shown without its accent.
- There are no gaps such as `{n}`, no colours and no question with a choice. For a price that a setting changes, write one line for each price.

`game.say('hello')` opens the box with this line. It is a move, so wait for `game.free`:

```js
defineRules({
  frame: ({ game, memory }) => {
    if (memory.greeted || !game.free) return;
    memory.greeted = true;
    game.say(0x20);
  },
});
```

With a line of your own it is `game.say('hello')` in the place of `game.say(0x20)`.

## A person who says your line

A person says the line of the game that belongs to that person. A rule can put your line in its place, in the frame in which the text box opens. `0x10` is 14 then, and `0x1cf0` holds the number of the line:

```js
const TEXT_BOX = 14;

defineRules({
  frame: ({ ram, memory, tell }) => {
    const isTalking = ram.read(0x10) === TEXT_BOX;
    if (isTalking && !memory.wasTalking) tell('line', ram.read(0x1cf0, 2));
    memory.wasTalking = isTalking;
  },
});
```

This one only tells which line it was. To replace it, write `ram.write(0x1cf0, game.line('hello'), 2)` at the place of `tell`, and only when it is the right moment: in your own room (`game.isIn`), or when `0x1cf0` holds the number you mean. Write only in the first frame of the box, as here. Later the text is drawn already.

Three other things have the number 14 at `0x10` too, and a rule has to tell them apart:

| What is open | How to know it |
|---|---|
| The item menu or the map | `ram.read(0x11)` is not 2. It is 2 for every text box |
| The text of an item the player just got | The player was not free in the frame before. Before a talk he was: keep `game.free` of each frame in `memory` |
| A line your own rule opened with `game.say` | `ram.read(0x1cf0, 2) === game.line('hello')` in the first frame of the box |

The game does not tell which person is talking. When there are two in the room, look which one stands nearer, see "Sprites" in "Numbers of the game".

**Paying.** Agree in the text box, and do the rest when the box is closed, in the first frame in which `game.free` is true again: look at the rupees once more, write the new sum, and call `game.give` in the same call of the rule. The example `shop` is a whole seller: an offer, a price from a setting, too few rupees, full pockets, and a line of thanks.
