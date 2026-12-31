<!-- @layer packages @kind doc -->
# Rooms

New rooms, and changes to rooms of the game.

Write a file `rooms/<name>.json` for each room, and list the names in `rooms` of `mod.json`:

```json
{ "rooms": ["shop"] }
```

A room begins from a room the game has. With `like` it is a new room, with `changes` it is that room itself:

```json
{
  "like": "0x119",
  "door": 93,
  "people": [{ "type": "0x35", "at": [30, 46] }],
  "chests": [{ "at": [40, 42], "item": 54 }]
}
```

| Field | Type | What it is |
|---|---|---|
| `like` | number of a room | A new room with the walls, the floor, the furniture and the music of this one. Its people, chests, hidden things and riddles do not come along. Only the ways out that lead outdoors stay. `rotp-mod list rooms` names the rooms that work |
| `changes` | number of a room, below 0x128 | This room of the game itself, with everything it has. What you write comes on top. Either `like` or `changes` |
| `door` | 0 to 128 | Only with `like`. This door outdoors leads into the new room, and no longer into the room behind it. `rotp-mod list doors` names the doors |
| `people` | list of `{ "type", "at", "below" }` | People, animals and enemies. `type` is a type of sprite. For one of your own write `"person": "<name>"` in the place of `type`. `at` takes even numbers. `"below": true` puts them on the lower floor. With `changes` this list stands in for all people of the room, and without the field they stay |
| `chests` | list of `{ "at", "item", "big" }` | Chests, 2 by 2 tiles, or 4 by 3 for a big one. The player opens them from below. `item` is a number from the table of items, plain such as 54, or a text such as `"0x36"`. For one of your own write its name, see "Items of your own". `"big": true` is one for the big key |
| `objects` | list of `{ "object", "at", "size", "layer" }` | Furniture, walls and floor. `size` is 0 to 15, 0 when left out. `layer` is 1, 2 or 3, 1 when left out, and the later ones are drawn over it |
| `without` | list of places | Takes away the objects of the room that begin at exactly these places |
| `bare` | `true` or `false` | Only with `like`. Nothing of the room comes along, also no wall. Then build all of it from objects |
| `dark` | `true` or `false` | A dark room. The light of the lamp shows a part of it. A new room is lit when this is left out |

Numbers may be plain, `281`, or a text, `"0x119"`. JSON knows no `0x` without quotes.

**Places.** A room is 64 tiles wide and 64 high, and a tile has 8 pixels. `[0, 0]` is the top left corner. A person covers 2 by 2 tiles and reaches one or two more up. Many houses fill only a quarter of that, so look at the floor first: `rotp-mod list rooms` prints for each room the part where the player can walk, where the way in is, and some roomy places. A roomy place is good for the `at` of a chest or a person: it has a free tile to the left and above, and three more to the right and below.

To find a place yourself, stand there and read it. In a room, `(game.x & 511) >> 3` is the tile from the left and `(game.y & 511) >> 3` the one from the top:

```js
defineRules({
  frame: ({ game, memory, tell }) => {
    memory.frames = (memory.frames ?? 0) + 1;
    if (game.indoors && memory.frames % 60 === 0) tell('place', { room: game.room, tile: [(game.x & 511) >> 3, (game.y & 511) >> 3] });
  },
});
```

**Objects.** `rotp-mod list objects` prints the numbers with the tiles they cover. The game draws them in the style of the room, and this tool has no pictures of them. So place one, look at it in the app, and go on. Everything the list does not have is refused, because it would change something else or stop the game.

**The way in.** Two ways, and one room can have both:

- `door`. The room behind that door can no longer be reached there. So take a door to a place that other doors lead to as well, never the door of a dungeon. `rotp-mod list doors` names those other doors. One room of the game can hold several places with a door each, so two doors to the same number are not always two doors to the same place. The list says which doors are open and which are shut or hidden at first, marks the dungeons, the shops and the ways through, says how the player gets there and in which part of the world that is, and where each door is outdoors, in the same pixels as `game.x` and `game.y`. The player stands before it at 8 to the right and 16 to 24 further down. "On foot after the opening" means that no item is needed once the first scenes of the game are over. For a few doors the way is not known, and the list says so. The examples of this guide all use door 93. Take another one for your own mod, because two mods with the same door get in each other's way: it leads to the room of the lowest one in the Mods Manager. While a seed is played this field rests, and only `game.enter` leads into the room.
- `game.enter('shop')` in a rule, for example when the player stands at a certain place outdoors.

The player leaves by the way out of the room. After a `door` he stands outdoors before it. After `game.enter` he stands where he was outdoors, and from inside a building he comes out at its door. So a rule that sends him in at a place has to wait until he has left that place, or he goes in again at once.

**Where am I.** `game.isIn('shop')` is true while the player is in the new room, also while a text box, a menu or the scene of an item is open. The number of a new room differs between profiles, so never write it into a rule. For a room with `changes` ask `game.room === 0x104`.

**What stays.** An opened chest stays open in the save, as in every room. People and enemies are there anew each time, see "Gone for good" in "Enemies of your own". A chest cannot be hidden or locked. For a thing the player gets only after a fight, use `game.give` in a rule, as the example `quest` does. A file never begins in a new room: the game starts the player at one of its own places. A save state begins where it was made.

**Several mods.** All mods of a profile have {{limit new-rooms}} new rooms together. A mod that finds no space cannot be turned on. When two mods change the same room, the lowest one in the Mods Manager wins.

## People for a room

A person with a picture and words of your own is the easiest, see "People of your own". The rest of this part is about the people of the game.

A person needs pictures the room can show. The app looks for a set of pictures in which all people of the room are there. When the game has no room with the same company, some are drawn with wrong pictures, and the log of the app names them. So one or two kinds in a room are safe, more are a matter of trying.

These stand still, say one line and do nothing else, so they are good for a person of your own. All three were tried in a new room:

| Type | Sprite |
|---|---|
| `"0x35"` | `target-innkeeper` |
| `"0x32"` | `target-brothers` |
| `"0xbc"` | `target-drunkard` |

Many others belong to a story: they give something, walk off, begin a scene or hold the player. The type 0xbb, the sellers of the game, is refused in a new room, because it stops the game there. Leave it alone in a room with `changes` and in `game.spawn` too. Sell with a rule instead, as the example `shop` does. Your own words come from "Own lines in the text box".
