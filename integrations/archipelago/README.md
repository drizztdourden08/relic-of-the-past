<!-- @layer integrations @kind doc -->
# Relic of the Past world package

The Archipelago world for Relic of the Past. The Python in `relic_of_the_past/` is a loader: every
location, region, rule, item and option comes from the TypeScript world as JSON, and everything
one profile settles comes in its player file.

## Build

```sh
pnpm run build:apworld
```

`tooling/apworld/build-apworld.mjs` runs the exporter
(`packages/randomizer/src/archipelago/export/`), writes the JSON into `relic_of_the_past/data/`,
writes `relic_of_the_past/archipelago.json` with the world version from
`packages/randomizer/src/archipelago/ap-game/` and the first and last of its
`SUPPORTED_AP_VERSIONS` as the minimum and maximum Archipelago version, and zips the folder
reproducibly (the same inputs give the same bytes). It writes to `build/archipelago/`: one
`relic_of_the_past-ap<version>.apworld` per supported Archipelago version, `relic_of_the_past.apworld`
(a byte-identical copy of the newest), and the index `relic_of_the_past.apworld.json` (`game`,
`module`, `worldVersion`, `appVersion`, `minimumAp`, `maximumAp`, and `builds`: for each version
its `file`, `sha256`, `size` and the name of its `.sigstore.json` signature bundle). The app build
runs it first and ships the folder in `resources/archipelago`. Archipelago loads a world by its
folder name, so a build saved for a host is named `relic_of_the_past.apworld`.
The same build writes `archipelia.world.json`, the Archipelia world: it tells an Archipelia server how
the game races, and names this apworld by folder and version for the options
(`packages/race-lobby/src/world/`).
The data folder, the manifest and the build output are generated and gitignored.

## Where each value comes from

| What | Where |
|---|---|
| Rule trees, locations, regions, items, options | the package (`data/*.json`), the same for every player |
| Which locations exist, the pool, locked spots, readings, seed values | the player file, `pre_rolled.world` |
| Which items stay in the player's own world ("Own World" keys, maps and compasses) | the player file, `pre_rolled.world.localItems`; the package adds them to Archipelago's own local items |
| Which items must lie in another player's world ("Different World" keys, maps and compasses) | the player file, `pre_rolled.world.nonLocalItems`; the package adds them to Archipelago's own non-local items |
| The gear a player begins with | the player file, `pre_rolled.world.startGear`; the package hands it over as Archipelago's own start inventory |
| Where a moved entrance leads | the player file, `pre_rolled.world.passages`: the passages with another end. A passage keeps its name and its rule |
| The rules that depend on what lies behind a moved entrance (the bunny ones) | the player file, `pre_rolled.world.rules`, in place of the tree the package has. Both are empty while every door leads where it always did |
| Pond demands, shelf prices, capacity profile (for the client) | the player file, `pre_rolled` |
| The rules of a race | the player file, `pre_rolled.race`, handed back unchanged in the slot data as `preRolled.race` |
| The plan of the telepathic hints (spots, awkward places, hinted items, filler order) | the player file, `pre_rolled.hints`, only while `hints` is on |
| The telepathic hints themselves, with the real placement | the package (`hints.py`), written after the fill into the slot data as `telepathic_hints` |

The app writes the player file (`renderPlayerYaml` in `packages/randomizer/src/archipelago/player-yaml/`)
from the profile's options and seed. The world model under `pre_rolled.world` is built from the
same fill world the local generator builds (`packages/randomizer/src/archipelago/pre-rolled/`), so the package never works out the
world from the options itself. A file with no model, or with options changed after the app wrote
it, is refused with a message naming the option.

Without the app, `node tooling/apworld/write-player-file.mjs --name <slot> --out <file.yaml>` writes the
same file, `pre_rolled.world` included, from plain options on top of the randomizer defaults. Give the
profile seed with `--seed <text>` (it defaults to the slot name, so a rerun writes the same world) and
options with `--options <file.json|yaml>` (a flat `key: value` map), `--set key=value ...`, or both
(`--set` wins). An unknown key or a value its option does not take fails with the list of valid ones.
For example: `node tooling/apworld/write-player-file.mjs --name RotP-B --out RotP-B.yaml --set death_link=true
small_key_shuffle=own_world shop_item_slots=6`. It prints the written path.

## A packed block, for a server that makes the player file

An Archipelia server writes the player files of a race by itself, from the options of the lobby. The
block is too big for that message, about 120 to 190 KB, so `pre_rolled` may also be
`{ "packed": "<base64 of the gzipped JSON>" }`, about 20 KB (`packedPreRolledOf`). The packed block also
holds `seed` and `accessibility`, and `packed.py` puts all of it in place before anything reads it. Beside
a packed block the file need not name any option. One it does name must be the default or fit the block.
The app also sends its player file to a lobby this way (`lobbyYamlOf`), with every option still listed: a
lobby takes 256 KB per file, and the plain one is larger.
Unpacking stops at 1 MB, and a block that is cut, broken or larger is refused with the reason. The file
the app saves stays unpacked, and both forms are read.

## A race in an Archipelago room

A race profile that plays in an Archipelago room writes its rules into the player file as
`pre_rolled.race`: `form` (`shared` for one world, `own-copy` for a room per player) and `text`, the
race as `raceText` of `@rotp/run-record` writes it. In a shared world the file holds one document per
player, each with its own slot name and the same rules. The package only passes the block on. The app
of a participant reads it back from the slot data and locks the same settings. The server knows
nothing about a race: the game follows its `!countdown`, reads `_read_race_mode` and the release and
collect permissions to warn about them, and says the time in the room at the end.

## The JSON files

### locations.json

A list, one row per location of the widest world (every pond rung, every shelf slot at its deepest
restock, the key drops):

```json
{ "key": "check-214", "id": 1380974792, "name": "Misery Mire - Big Key Chest",
  "region": "region-205", "prize": false,
  "requires": { "always": true }, "rule": { "op": "all", "of": ["..."] } }
```

`requires` is `{ "always": true }` for a location every world
holds, or `{ "present": "pond" }` / `{ "present": "shop" }` / `{ "present": "minigame" }` for one that exists only while the
world model lists it. `rule` is the engine's own rule tree (`packages/randomizer/src/world/rules/rule-node.type.ts`).

### regions.json

```json
{ "start": "region-001",
  "regions": [{ "id": "region-001", "name": "Menu" }],
  "exits": [{ "name": "Links House S&Q", "from": "region-001", "to": "region-064", "rule": { "op": "true" } }],
  "events": [{ "key": "check-351", "name": "Ganon beaten", "region": "region-162", "rule": { "op": "all", "of": ["..."] } }] }
```

A region's id is its Archipelago name. `events` lists the story events the rules ask about. Each
one is created in its region as an Archipelago event: a location and an item, both without an id,
both named after the event, the item locked to the location. A rule asks for an event by its key,
and the goal is the event `game.json` names as `goalEvent`.

### items.json

```json
{ "key": "item-011", "id": 1381040138, "name": "Hookshot", "classification": "progression" }
```

`classification` is what the pool calls the item under the default options. The world model's
`classes` restates the class of every item one profile uses; an item a rule reads is at least
`progression_skip_balancing`, because Archipelago only counts advancement items while it sweeps.
The traps of a seed have the class `trap` there. They take the place of filler, and
`fillerItem` never names one, so an item Archipelago adds by itself is not a trap.

### rules.json

```json
{ "primitives": { "walletAtLeast": ["amount"], "canExtendMagic": ["smallmagic"] },
  "helpers": [{ "name": "canLiftRocks", "args": [],
                "rule": { "op": "any", "of": [{ "op": "has", "item": "item-028" }, { "op": "has", "item": "item-029" }] } }] }
```

`helpers` holds every derived helper call the trees make, by name and arguments, with the tree it
stands for. The loader implements the six primitives itself (`primitives.py`); the three things
it adds to them are listed, with the reason for each, at the end of this file.

### options.json

```json
{ "key": "capacity_explosives_start", "type": "choice", "displayName": "Explosives starting max",
  "description": "", "default": "0", "choices": [{ "value": "0", "id": 0 }, { "value": "10", "id": 10 }],
  "numeric": false, "locked": false }
```

`type` is `toggle`, `choice`, `range`, `text` or `dict`. A choice keeps the app's spelling of each
value and a numeric id; when every value is a whole number the id is that number. The player file
writes a choice whose value is the word `random` as its id, because Archipelago reads that word as
its own "roll one" keyword; the package maps the id back to `random`. Two rows exist
only for the package: `seed_text` (the profile seed) and `pre_rolled` (a dict, written by the app).

Every option of the app is in this file. A randomizer change must work the same in a local seed, in
an Archipelago room and in an Archipelia room, so no option is held back. An option that draws
something from the seed (`flute_dig_spot`, the results and the maze of the minigames) needs no Python: its value and
`seed_text` go out in the slot data as `options` and `seed`, and the app draws the result from them
with the code a local seed uses (`packages/randomizer/src/world/seed-twists/`). An option whose
result depends on where the items of every world ended up (`hints`) has a part in Python: the app
sends the plan in `pre_rolled`, and the package fills it in after the fill (see the telepathic hints
below). When a row is added or changed, raise `AP_WORLD_VERSION`: the app refuses slot data of
another world version, except the older ones named in `packages/randomizer/src/archipelago/playable-worlds.constants.ts`.
Those are proven to play the same, so a room that is already running goes on after an app update.

Before an older version goes on that list, compare the code of its release with the new code on
rooms the old world file generated, with many different options. Every id and name of a location and
an item must be the old one. From the same slot data both must build the same placement, the same
overrides and lines, the same logic for any set of items and the same tracker, and report the same
checks. One difference keeps the version off the list.

### The telepathic hints in the slot data

With `hints` on or full, `fill_slot_data` adds `telepathic_hints`: 21 entries, one per telepathic
tile, storyteller and the tree (20), and one for the sign that announces the hints. With `hints` off
the field is missing and the game keeps its own text. Each entry has `message_id`, the game message it
replaces, and a `kind`:

| `kind` | Fields | What the game says |
|---|---|---|
| `place` | `location` (a key of this world), `item`, and `player` and `game` when the item is another slot's | what sits in an awkward place of this world |
| `pair` | `locations` (two keys), `items` (two of `item`, `player`, `game`) | the two west chests of one dungeon |
| `item` | `item`, `location` (the Archipelago name), `key` when the place is in this world, else `player` and `game` of the world that holds it | where a hinted item of this slot is |
| `filler` | `line` | one of the ten joke lines |
| `sign` | `mode` | that the tiles hold hints |

Item and location names are the Archipelago names, unchanged. The list is drawn with a generator
seeded from the multiworld seed, the slot and `seed_text`, so a rerun of the same seed writes the same
list. Nothing of it is printed, logged or written to the spoiler: it exists in the slot data only,
which the server hands to the slot's own client. The app hides the other players' names in these
lines while Streamer Mode is on.

### game.json

The game name, the world version and the key of the goal event (`goalEvent`, a key of
`regions.json` `events`). The goal is met once that event's item is held.

## Rule trees in Python

`rules.py` compiles a tree into a closure over Archipelago's `CollectionState`:

- `has`, `hasAny`, `hasDistinct` count an item only while it is USABLE: an item every use of which
  spends the meter is unusable on the meter's empty rung. `countGroup` is the raw count.
- `option` tests and `{ "option": key }` arguments read `pre_rolled.world.readings`.
- `seed` tests and `{ "seed": key }` arguments read `pre_rolled.world.seedValues`: each shelf's
  price, each pond rung's demand, each pond slot's wallet price, the dearest price of each minigame. The trees never carry a value, so
  one package serves every seed.
- `exit` is looked up by name when asked, never inlined, because passages can refer to each other.
- A progressive item also counts as its tier (`pre_rolled.world.tiers`), as the engine's collect does.

## What the loader implements beyond the six primitives and why

The trees, the pool and the world model all come from the app. Three pieces of logic still live
in Python, each at a point no tree can reach: under the interpreter's own `has`, or inside a hook
Archipelago calls on the world.

- **The usability rule** (`primitives.py` `usable`, used by `has`). The interpreter's contract
  for `has` is "held AND usable": an item every use of which spends the meter counts as absent
  while the meter stands on its empty rung (`world/item-usability.ts`). The trees call `has` and
  expect that answer, so the rule sits under `has` itself, the one place every tree reads an item
  through.
- **Tier counting** (`__init__.py` `collect` and `remove`). A progressive item is also counted as
  the tier it has reached (`pre_rolled.world.tiers`), the way the engine's own collect maps a
  progressive copy to its rung. Archipelago changes a `CollectionState` only through a world's
  `collect` and `remove`, so the mapping has to be made there, in both directions, or a swept
  state and a state an item was taken back from would disagree.
- **The dungeon pre-fill** (`dungeon_fill.py`, called from `pre_fill`). Items restricted to their
  own dungeon (prizes, big keys, small keys, maps, compasses) are placed before the main fill, in
  the same passes the engine runs (`world/fill/dungeon-fill.ts`). `pre_fill` is Archipelago's own
  hook for items with a restricted placement, and `worlds/alttp` places its dungeon items the same
  way; left to the main fill, a pinned item would compete with the whole multiworld's pool for its
  few legal spots.
