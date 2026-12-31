<!-- @layer packages @kind doc -->
# Kind: enemy

An enemy with a picture of your own, two of them in a new room with a chest. No code.

The command `new` makes `people/blot.png` from the drawing. After a change of the drawing run `rotp-mod draw .drawings/people/blot.txt --out people/blot.png`.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "A new room with an enemy nobody has met.",
  "level": "content",
  "api": "0.1",
  "adds": {},
  "people": ["blot"],
  "rooms": ["cellar"]
}
```

```json people/blot.json
{
  "height": 16,
  "turns": false,
  "frames": 2,
  "pace": 12,
  "enemy": { "moves": "follows", "speed": 10, "health": 4, "harm": "little", "drops": "hearts" }
}
```

```json rooms/cellar.json
{
  "like": "0x119",
  "door": 93,
  "people": [
    { "person": "blot", "at": [22, 40] },
    { "person": "blot", "at": [40, 42] }
  ],
  "chests": [{ "at": [32, 40], "item": "0x36" }]
}
```

```text .drawings/people/blot.txt
k #281838
l #d8b0f8
m #a060d8
d #683098
w #ffffff

................................
................................
................................
......kkkk......................
....kkllllkk....................
...kllllmmmmk...................
..kllllmmmmmmk..................
..klllmmmmmmmk.......kkkkkk.....
..klmmmmmmmmmk....kkkllllmmkkk..
.klmmkwmmwkmddk..klllllmmmmmmmk.
..kmmkwmmwkddk...klllmmmmmmmmmk.
..kmmmmmmmdddk..klmmmkwmmwkmmddk
..kmmmmmdddddk...kmmmkwmmwkdddk.
...kmmmdddddk....kmmmmmmmdddddk.
....kkddddkk......kkkmdddddkkk..
......kkkk...........kkkkkk.....
```
