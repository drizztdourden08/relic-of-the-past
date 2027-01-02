<!-- @layer docs @kind doc -->
# Testing

## Unit tests

Logic is covered by Vitest. Run the file you're working on, not the whole suite:

```bash
pnpm exec vitest run apps/desktop/tests/<file>
```

Tests live in the package they test, under `packages/<name>/tests/`. Tests that drive the app, or several packages at once, live under `apps/desktop/tests/`, and the tests of a repo tool under `tooling/<tool>/tests/`. The save-state fixtures stay in `tests/fixtures/`.

Vitest tests are **throwaway by default**, the same rule as Playwright specs below: write it, run it, delete it once it's done its job. A test becomes permanent only when the maintainer asks for it, and a permanent one carries a `.keep.test.ts` suffix instead of `.test.ts`, no matter which `tests/` folder it lives in (Vitest tests aren't segregated into a scratch vs. permanent folder the way Playwright specs are, since they're organized by subject, not by lifespan). `.gitignore` enforces the default: `*.test.ts` under each of those `tests/` folders is ignored, `*.keep.test.ts` is excepted, so an un-kept test naturally never reaches a commit.

Don't add the `.keep` suffix, or rename an existing test to add it, on your own initiative. If a throwaway looks worth keeping, say so and ask.

### Test-coverage registry

`tests/COVERAGE.md` is a living matrix of app features/areas against their test coverage (covered / partial / none), kept at the root of `tests/` on purpose so a gap is visible at a glance. **It must be kept up to date**: when a `.keep.test.ts` file is added, removed, or its target area changes, update the matching row in the same change. Don't let it drift into a stale snapshot.

## Checking the running app

The app can drive itself from the command line, which is usually quicker than a browser test for confirming a change. Build first with `pnpm run build`, make sure a profile and the save slots you reference exist, then run the built app with a flag:

| Flag | What it does |
|------|--------------|
| `--auto-state=N` | start with the active profile and load save-state slot N |
| `--screenshot=NAME` | capture the window to `Data/screenshots/NAME.png` in the app's user-data folder |
| `--dump-layers=N` | write the collision grid for slot N to `debug-output/dump-layers.json` |
| `--dump-nav=N` | write the navigation state for slot N to `debug-output/dump-nav.json` |
| `--muted` | mute audio |
| `--no-focus` | open the window without taking focus |
| `--instance=NAME` | run as a named instance: own profile, own identity, and read-only for the two shared files below. See the note after this section: some app-wide tool state still isn't sandboxed |

For example:

```bash
pnpm exec electron apps/desktop/dist/electron/main.js --no-focus --muted --instance=big-key --auto-state=test-jail-cell --screenshot=snapshot
```

The JSON dumps are the most reliable way to check navigation and collision behavior, so read those instead of squinting at a screenshot.

### Scripted input and Archipelago flags

Five more flags let a run play the game, reach a multiworld and report what happened without anyone at the keyboard. All five count as automation flags, so the launch stays hidden and muted, the same as `--auto-state`.

| Flag | What it does |
|------|--------------|
| `--input-script=PATH` | play a JSON file of frame-timed pad input into the game |
| `--ap-connect=HOST:PORT:SLOT[:PASSWORD]` | point an Archipelago (online) profile at a plain Archipelago server and slot before the game boots, creating the profile from the server's slot data when none exists |
| `--lobby-join=HOST[:PORT]:CODE` | join an Archipelia lobby with an Archipelia profile (created when none exists), wait for the host to start the room, then boot the game connected to it |
| `--profile-name=NAME` | the profile `--ap-connect` / `--lobby-join` use or create, by exact name |
| `--event-log=PATH` | append one JSON line per Archipelago event to PATH, for a test that waits on the game |

**`--input-script`** takes a JSON array of events. Frames are counted from the first frame after `--auto-state` has loaded (or after the game starts, with `--auto-start`):

```json
[
  { "frame": 120, "press": ["A"] },
  { "frame": 130, "hold": ["Up"], "for": 40 }
]
```

- `press` taps the buttons for 3 frames unless `for` says otherwise; `hold` needs `for`, the number of frames.
- Buttons are `B Y Select Start Up Down Left Right A X L R`, in any letter case. Overlapping events combine.
- The game is paused while the script plays and advanced one frame per tick, so the same script on the same save gives the same result however slow the machine is. The game stays paused for a `--screenshot` taken afterwards, so the picture is the frame after the script's last one. Without `--screenshot` the game resumes when the script ends.
- Pair it with `--screenshot=NAME --screenshot-frames=N` to see the result. A long script needs a larger `--screenshot-timeout=SECONDS`.
- A script that cannot be read or parsed stops the launch with an error in the app log; nothing is played.
- **Tracked script: `apps/desktop/tests/fixtures/input-scripts/links-house-chest.json`.** Played from the save `test-links-house` (Link standing beside his bed in Link's house, room 0x104, nothing collected), it walks him right, down along the south wall and right again to the chest, faces it and opens it. The chest's item (the lamp in a vanilla seed) is granted at frame 233 and the "You got it" text box shows at about frame 285; the extra `A` taps close it, and the game is back in normal play by frame 345. The script ends at frame 443 and tolerates a start a few frames late, so it opens the chest the same way. Run it with `--auto-state=test-links-house --input-script=apps/desktop/tests/fixtures/input-scripts/links-house-chest.json`.

**`--ap-connect`** rewrites an Archipelago (online) profile's server, slot and password and the game connects the way it does after a normal start. The host may not contain a colon, so IPv6 literals are not supported. The password is everything after the third colon. Which profile it uses:

- With `--profile-name=NAME`: the profile called NAME. It is created when it does not exist, and the launch stops if it exists but is not an online profile.
- Without it: the active profile when that already is an online profile; otherwise the profile called after the slot; otherwise one created with the slot's name.
- A created profile shares the ROM, language and sound pack of the profile the launch started on, has Developer Tools and Experimental Features on, and is selected for the launch. Its options come from the server: the launch connects once as the slot (and leaves), reads the Connected packet's `slot_data`, and stores that as the profile's options, seed and Death Link setting. A server that is unreachable, refuses the slot or holds slot data from another world version stops the launch with the reason in the app log.

The slot data RotP reads (`parseSlotData`): `worldVersion` (the app's, or an older one listed as playing the same), `seed`, `options` (a flat map of option name to string, number or boolean), `medallions` (`mire`, `turtleRock`), `deathLink` and `preRolled`. Every name in `options` is a key of the option catalog (`packages/randomizer/src/world/options/`); a name missing from the slot data keeps its baseline value. The keys:

```text
accessibility big_key_shuffle compass_shuffle dark_room_light_required death_link
difficulty_heart_cap dungeon_prize_shuffle flute_dig_spot four_sword_palace
hints include_npc_checks include_world_items key_drop_shuffle map_shuffle retro_arrow_cost_silver
retro_arrow_cost_wood retro_bow shop_item_slots shop_price_bottle shop_price_modifier
shop_shuffle_mode shop_slot_depth small_key_shuffle
```

Three more families are generated, not listed: `capacity_upgrades_enabled`, `capacity_progressive` and every key matching `capacity_(explosives|projectiles|meter|wallet)_(mode|start|max|count|curve|jumps)` (`world/capacity/capacity-option-keys/`), and `pond_share` with the per-pond ask keys of `pondAskKeysOf` (`world/pond/pond-ask-keys/`), and the rows of the setting blocks: every key that starts with `start_`, `gear_`, `entrances_`, `bushes_`, `pots_`, `dungeon_keys_`, `universal_keys_`, `traps_`, `one_hit_`, `elsewhere_`, `goal_`, `enemies_`, `boss_shuffle_`, `enemy_health_`, `enemy_damage_`, `drops_`, `thieves_`, `medallions_`, `boss_items_`, `sellers_`, `tricks_`, `include_npc_`, `include_world_`, `key_drop_`, `dungeon_prize_` or `flute_dig_` (`world/setting-blocks/`). Every option of the app works in an online seed. With `hints` on or full the slot data also holds `telepathic_hints`, the 21 hint lines the world wrote after the fill (`integrations/archipelago/README.md` lists the fields); the app reads them into the placement (`parseTelepathicHints`, `onlineHintsOf`), and a slot without the key keeps the game's own text.

A randomizer change works the same in a local seed, in an Archipelago room and in an Archipelia room. An option that draws something from the seed (`flute_dig_spot`, the minigame blocks) sends only its own value and the `seed`. The app draws the result from those two on both sides, through `seedTwistsOf` (`packages/randomizer/src/world/seed-twists/`).

**`--lobby-join`** uses an Archipelia profile, picked the same way as for `--ap-connect`: `--profile-name=NAME` names it exactly; without that the active profile when it is an Archipelia profile, otherwise the one called `RotP-` plus the first four characters of the lobby code. A missing profile is created and joins the lobby through the code the profile form runs. Its name is also its slot name, so it must be a valid slot name (at most 16 characters, no braces). The lobby's `lobby.info` reply fixes the server, code and Archipelago build; it carries no per-slot options, so a created profile starts from the form's default options. The host and port are the lobby's, and the code is the eight-character lobby code, written with or without its dash. The port is optional and defaults to the lobby port. The launch waits (up to 15 minutes) for the lobby to start its room; when that happens the profile becomes an online profile for the room, and the game boots connected to it. A profile that already joined this lobby (same server and code) resumes its saved membership instead of joining again, also after the room started, so a relaunch with the same `--lobby-join` rejoins the same session; a profile that belongs to another lobby stops the launch with the reason. A relaunch without `--lobby-join` resumes the membership too, and the game reconnects to the room the profile points at. `--ap-connect` and `--lobby-join` cannot be combined, and neither boots the game by itself: add `--auto-state=NAME` or `--auto-start` (without one, `--lobby-join` only joins and waits).

With either flag, the `--auto-state` save load and the `--input-script` wait (up to 5 minutes) until the Archipelago client of the launched profile is connected, so a check the script makes reaches the server. When the launch uses another profile than the one it started on and that profile has no manual save named by `--auto-state`, the save is copied from the starting profile first.

**`--event-log`** writes through the main process, one JSON object per line, appended and flushed per line (the file and its folder are created on the first line). Only the online Archipelago client writes to it; the frame is the number of emulator frames the core has run since it booted, so it advances with `--input-script` steps and with real play alike.

```json
{"t":"location-checked","id":<AP location id>,"name":"...","frame":n}
{"t":"item-received","id":<AP item id>,"name":"...","from":"<player>","self":true,"frame":n}
{"t":"connected","slot":"...","server":"..."}
{"t":"disconnected","reason":"..."}
```

- `location-checked` is written when this instance reports a check (the line is written even if the server is not reachable yet; the report is then sent on connect).
- `item-received` is written when an item the server sent is handed to the game. `from` is the sending player, or `the server` for items the server sent itself; `self` is true when the sender is this slot. An item Link picked up himself comes back from the server as an echo; the game has already given it, so the echo writes no line.
- `disconnected` carries the reason in English: `Connection lost` or `Could not reach the server` (the client retries), the text of a refusal, or the line of a closed session.

For example, two instances playing the same multiworld, one through a lobby and one by hand:

```bash
rotp worktree launch a test-links-house --lobby-join=192.168.1.20:38281:K7M2-Q9XD --input-script=chest.json
rotp worktree launch b test-links-house --ap-connect=192.168.1.20:38282:Player2 --input-script=chest.json
```

Launch test runs with `--no-focus --muted` so the window doesn't grab focus while you work. For a quick dev-server boot check, use `pnpm run dev -- --no-focus --muted`.

### Mandatory: an automated launch always names its own profile

> **Every automated launch must pass `--instance=NAME` and use that instance's own
> profile.** Never launch automation against the profile that opens by default. That
> profile, its save states and its settings belong to the person at the keyboard and are
> relied on for their own testing, so an automated run must leave them exactly as it found
> them.

An `--instance=NAME` launch gets its own profile (created by `rotp worktree create NAME`,
pre-loaded with a copy of the named save states) and identifies itself on screen and on the
taskbar, so it is never mistaken for the real app. See
[parallel-worktrees.md](parallel-worktrees.md).

The app enforces the "changes nothing shared" half of this instead of trusting the caller.
Any launch carrying an automation flag is **read-only** for configuration every launch
shares:

| Shared file | What it controls | On an automated launch |
|---|---|---|
| `lastProfileId` in `Data/app.json` | which profile opens by default | never written |
| `Data/config/window-state.json` | window size, position, maximized/fullscreen | never written |

So forgetting `--instance` cannot repoint the default profile or move the window. It
does mean the run shares the user's save data, which is exactly what the rule above exists
to prevent. Pass the flag.

### `--instance` sandboxes profile data, not app-wide tool state

`--instance` selects a game **profile** (`app.getPath('userData')` is one fixed directory
regardless of the flag, as `initPaths` in `@drizztdourden08/brock-electron` shows), so anything that isn't
stored inside `Data/profiles/<id>/` is shared across every instance, named or not. Besides
the two enforced-read-only files above, five files sit directly under `Data/` and are
**global by design:** they're tool/UI preferences, not gameplay state, so
they don't belong per-profile any more than a window's size would:

| File | What it holds |
|---|---|
| `Data/ui-views.json` | Data Inspector view-state: per-collection columns, sort, filters |
| `Data/nav-review.json` | navigation-baseline review progress |
| `Data/connection-review.json` | connection-review progress |
| `Data/sprite-review.json` | sprite-review progress |
| `Data/stick-calibration.json` | controller stick calibration (hardware, not a save) |

Unlike the two files the app refuses to write, these are meant to be written, and normal use
updates them. The consequence for automation: **a `--instance` launch is not
a safe sandbox for exercising a real UI flow that saves through one of these files.**
Resizing/sorting/filtering a live Data Inspector column, for example, debounce-saves
straight to the one shared `ui-views.json`, which is where the maintainer's own hand-tuned
layouts live. Before driving that flow with Playwright, read the file first; if it holds
real content, verify with a throwaway unit test against the pure logic instead of the live
UI, or stop short of the save-triggering interaction.

## Playwright

Playwright specs are **throwaway by default**. The app changes quickly and specs go stale within days, so a one-off check belongs in `tests/scratch/` (gitignored): write it, run it, delete it.

A spec becomes permanent only when the maintainer asks for it. Those live in `apps/desktop/tests/e2e/` with a `.keep.spec.ts` suffix and are documented in that folder's README, which records what each one guards against. Don't add one, or move a spec there, on your own initiative. If a throwaway looks worth keeping, say so and ask.

A few files make up the test harness and shouldn't be changed casually: `apps/desktop/electron/handlers/test-handlers.ts` and `apps/desktop/src/views/GameSession/behavior/useAutoTest.ts`. If you think one needs to change, check with the maintainer first.

## Opening an Archipelago location by name

A running automation launch (hidden, `--no-focus --muted`) exposes the app tool `rotp_check_location` on Brock's MCP bridge (the `brock-mcp` helper; discovery file `bridge.<instance>.json` in `%AppData%/relic-of-the-past`). It opens the chest or event behind an Archipelago location, as if the player had collected it; the connected session then reports it to the AP server through the normal location poll.

Call it with the MCP `tools/call` request, once or many times while the app runs:

```json
{ "name": "rotp_check_location", "arguments": { "name": "Blind's Hideout - Top" } }
```

The name is matched, ignoring case, against the AP location names (`AP_LOCATION_NAMES`). An unknown name returns an error listing near matches. It also fails with a message when the game core is not running, when the location has no chest or event to open (shop and pond slots), or when its completion is a counter the console will not fake. With Developer Tools off it is refused, like the tools below. Load a game and connect first.

## Playing together on one computer

A development build started with `--play-together=NAME` joins a shared game on this computer. The first copy holds the connection, and every other copy with the flag reaches it. Two copies need two worktrees, because one worktree has one development port. The players see each other, and share what the first one picked:

| `--play-together-share=` | Shared |
|---|---|
| `everything` (without the flag) | items, hearts, keys, doors and chests, the story, Rupees and ammunition, bottle contents |
| `items` | items and hearts |
| `see` | nothing |

The app tool `rotp_play_together` drives it while the app runs: `action` is `join`, `leave` or `read`, `name` is the name the others see, and `share` one of the three values above. A player who comes back under the same name goes on where he left, and what he did alone counts. The list of the shared game lives in the first copy and ends with it.

## Moving Link and reading the game without playing it

Seven more app tools sit beside `rotp_check_location` on the same bridge, with the same availability: a running automation launch, a loaded game. They put Link on any screen, read and change memory and named statuses, and press buttons, so a test reaches its starting point in one call with no walking and no window. They need Developer Tools on for the profile (a created automation profile has it on). Every reply carries `state`, the game state after the call, so one call is enough to know whether it worked, and every error says what to do next.

| Tool | Arguments | What it does |
|------|-----------|--------------|
| `rotp_teleport` | `screen`, `x`, `y`, `unit` (`px`, `tile` or `world`), `facing` (`up` `down` `left` `right`), `actor`, `check`, `force`, `reload`, `layer` (`upper` `lower`), `world` (`light` `dark`), `wait` | loads a screen through the game's own loaders, then places Link |
| `rotp_game_state` | none | the exact screen (`screenId`, `screenName`, `gameId`), the whole outdoor `area`, `placeNote`, position (`world`, `inScreen`, `inArea`, `tile`), facing, layer, module and submodule, dialogue open, message index, the bird map (`birdMap`), what holds Link (`heldBy`), health, stage |
| `rotp_read_memory` | `space` (`ram` or `save`), `address`, `length` | reads up to 4096 bytes |
| `rotp_write_memory` | `space`, `address`, then `value` with `width` (1 or 2), or `bytes` as hex pairs | writes bytes, with no linked effect |
| `rotp_status_get` | `name` (leave out to list every fixed status) | reads a named status |
| `rotp_status_set` | `name`, `value`, `raw` | sets a named status through the game's own rule for it |
| `rotp_press` | `buttons` (such as `A` or `Up+A`), `frames`, `then` | holds buttons for exact frames, then runs `then` more frames with nothing held |

### Teleport

`screen` takes a screen record id (`screen-201`), a screen name, or the game's own index as `overworld:<index>` or `room:<index>[:<entrance>]`. An unknown value answers with near matches. A large outdoor area is four screens, one per quarter, and each quarter is named and accepted by its own id, name and index. Each class of screen loads through the loader the game uses for it:

| Screen | How it loads |
|--------|--------------|
| Overworld, light or dark (`overworld:0x00` to `0x7f`, dark from `0x40`) | the exit loader, as when Link walks out of a door onto that screen |
| Special overworld areas (`overworld:0x80` to `0x82`, `0x88` to `0x8a`, or `room:0x180`, `0x181`, `0x182`, `0x189`) | the exit loader onto the screen the area hangs from, then the game's entry into the area |
| Dungeon, house or cave room with an entrance | the entrance loader, as when Link walks in |
| Inner room with no entrance of its own | the entrance of the same building, then the game's room warp |

`x` and `y` count from the top-left corner of the screen, in pixels or, with `unit: "tile"`, in 8 px tiles. For a quarter of a large area that corner is the quarter's own. `unit: "world"` takes world pixels, as `position.world` reports them. Without them Link keeps the spot the loader puts him on. The position is checked with the collision the game itself uses, with Link's box on his layer: a wall, a pit, a ledge, deep water without the Flippers and a spot outside the screen are refused, and the error names the nearest valid position. `force: true` places him anyway, for a bug reproduction. After the move Link stands still, with nothing carried and no dash or transition left over. A call that names the spot Link already stands on leaves the camera, and outdoors the sprites, as they are.

`actor` or `check` (a record id or a name) stands Link beside that person, or under that chest, facing it, so the next press of A talks or opens. The spot comes from the game's own contact test against the live sprite. A person who is not on the screen at the current story stage is reported as such; set the stage first with `rotp_status_set`. A chest is refused with its own reason when the room still hides it (`chest-hidden`: clear the room first), when the save already opened it (`chest-opened`), or when no spot under it from which A reaches it can be stood on (`chest-blocked`).

Enter a shop through its door, not by teleport. Several shops share one room, and the game tells them apart by the place Link came from. After a teleport the shelves show the original goods, also in a seed.

A teleport is refused while the game cannot take it, with a reason: no game in play (title, file select), a dialogue or menu open (close it with `rotp_press`), a load or scroll under way (pass `wait` with a frame count, and the tool runs up to that many frames until play resumes), or Link without health.

### Memory and statuses

`rotp_read_memory` and `rotp_write_memory` take an offset in one of two spaces: `ram`, the work RAM from `0x00000` to `0x1FFFF`, and `save`, the save block of the file in play from `0x000` to `0x4FF`. A range that leaves the space is refused and nothing is written. `address` and `value` are text, in decimal or `0x` hex.

A status is a name for the right byte or bit. The fixed names: `stage`, `progress-flags`, `progress-3`, `map-marker`, `starting-point`, `world`, `follower`, `health`, `max-health`, `magic`, `magic-consumption`, `rupees`, `rupees-shown`, `bombs`, `arrows`, `keys`, `bomb-upgrades`, `arrow-upgrades`, `ability-flags`, `compasses`, `big-keys`, `dungeon-maps`, every item (`bow`, `boomerang`, `hookshot`, `powder`, `fire-rod`, `ice-rod`, `bombos`, `ether`, `quake`, `lamp`, `hammer`, `flute`, `bug-net`, `book`, `bottle-index`, `cane-of-somaria`, `cane-of-byrna`, `cape`, `mirror`), every gear level (`gloves`, `boots`, `flippers`, `moon-pearl`, `sword`, `shield`, `armor`), `pendants`, `crystals`, `heart-pieces` and `bottle-1` to `bottle-4`. Three families take a parameter: `room:<index>` is a room's flags word, `overworld:<index>` an overworld screen's flags byte, and `event:<check id, check name or bit>` one bit of the story-event ledger. A check name that several checks share is refused with their ids; pass one of them. A misspelt name answers with the names closest to it. An unknown name answers with near matches.

`rotp_status_set` takes its `value` as text (`"24"`). It sends health, magic, rupees, bombs, arrows, keys, items, gear and bottles through the setter the cheat console uses, which clamps the value and redoes what depends on it (the Flippers also grant swimming, for example). That setter works only with the cheats turned on for the profile and Vanilla Safe off; when it leaves the value unchanged the reply says so. The teleport, the memory tools and `raw` writes need only Developer Tools, and work with Vanilla Safe on. `raw: true` writes the byte itself. The reply holds the value before and after, read back from the core.

### A full example: talk to a person

Teleport in front of the person of `screen-201`, press A, and read that a dialogue opened:

```json
{ "name": "rotp_teleport", "arguments": { "actor": "actor-005" } }
{ "name": "rotp_press", "arguments": { "buttons": "A", "frames": 3, "then": 30 } }
```

The first reply has `ok: true` and `state.screenId: "screen-201"`, with Link touching the person and facing them. The second has `state.dialogueOpen: true` and the `state.messageIndex` of the text on screen. Press A again to close it before the next teleport.

### The same calls in plain node

The logic lives in `@rotp/game-core` and takes the core module as its first argument, with no app, renderer or store behind it. A node script that holds a headless core (`WasmInitHeadless`, the developer-tools gate word, a loaded save; `apps/desktop/tests/story-events/core-harness/core.ts` shows the boot) calls the same functions:

```ts
import { SNES_BUTTON_BITS } from '@rotp/game-data';
import { devMemory, devTeleport, readGameState, statusSet, teleportInFront, teleportTo } from '@rotp/game-core';

teleportTo(core, { screen: 'screen-201', x: 120, y: 152, facing: 'up' });
statusSet(core, 'stage', 2);
devMemory.write(core, { space: 'save', address: 0x3ca }, 0x40);

const arrival = teleportInFront(core, { actor: 'actor-005' });
devTeleport.runFrames(core, 3, 1 << SNES_BUTTON_BITS.A);
devTeleport.runFrames(core, 30);
const { dialogueOpen, messageIndex } = readGameState(core);
```

`core` is the Emscripten module (the object with `ccall` and `HEAPU8`). `devTeleport` holds one method per core export (`playState`, `wait`, `checkPosition`, `placeLink`, `toOverworld`, `toRoom`, `findSprite`, `frontOfSprite`, `frontOfChest`, `runFrames`), and `devMemory` has `read`, `write`, `readRange` and `writeRange`.

## Playing a seed by hand through the tools

Eighteen more app tools let a player on the bridge finish a whole seed with the game's own moves: walk to an exit, go through it, clear the screen, pick up what dropped, open each check. None of them loads another screen. A screen changes only because Link walked into a door, a stair, a hole or a screen edge and the game ran its transition, so a broken transition shows as a failed call.

All positions are world pixels, the same frame as `position.world` of `rotp_game_state`. Every reply carries `ok` and the `state` object of `rotp_game_state`; a refusal carries `error`, and `nearMatches` when a name was close. The lists also carry `playNote`, which is null in normal play and otherwise says why the list can be wrong (a menu, a text box, a load). The tools that move Link refuse outside normal play, except `rotp_action` with `interact`, which also answers an open text box. The walking and exit tools also refuse while Link sleeps in his bed at the start of the game: close the message, then wake him with `rotp_press` A.

One tool drives the game at a time. While a teleport, a button, walking, exit, collect, clear, wait, save, flute or turn tool runs, a second one of them is refused with the name of the first, and nothing happens. The lists and the memory and status tools can still be called.

The bridge drops an answer after 15 seconds, so a call that drives the game ends by itself after 10. It then answers `partial: true` and says how to go on:

- `rotp_play_turn` names the command it stopped at in `stopped` and gives the commands not started in `left`.
- `rotp_wait_until` gives `framesLeft`, the `frames` to call again with.
- `rotp_fly` leaves the bird on its way; call again with the same `landing`.
- `rotp_press` gives `left`, with the `frames` and `then` that did not run.
- The walking tools and `rotp_go_through_exit` stop with the reason `time-limit`; call again with the same arguments.
- `rotp_collect_items` lists what is still on the ground in `left`, each drop with its `reason`; call again.
- `rotp_use_item` and `rotp_action` report the frames that ran; play the rest with `rotp_press`. When the time ends before Y was pressed, the error says so; call again with the same arguments.
- `rotp_clear_screen` gives `settledFrames`, the frames that ran after the kill; read `rotp_list_items` a moment later.

| Tool | Arguments | Reply |
|------|-----------|-------|
| `rotp_list_exits` | `spoil_unused_doors` | `screen` (`indoors`, `index`, `screenIndex`, `origin`), `link` (`world`, `tile`), `quarters`, `exits` |
| `rotp_stand_at_exit` | `id`, `screen`, `place` | `method` (`walked` `placed` `missed`), `walk`, `facing`, `exit`, `end`, `transitionStarted`, `wentThrough`, `to`, `note` |
| `rotp_go_through_exit` | `id`, `screen`, `direction`, `frames` | `from`, `to`, `expected`, `frames`, `transitions`, `reason`, `matched`, `exitState` |
| `rotp_walk_to` | `x`, `y`, `floor`, `place` | `target`, `method`, `arrived`, `walk` (`reason`, `frames`, `end`, `floor`, `distance`, `by`, `aim`) |
| `rotp_fly` | `landing`, `world` | `from`, `to`, `frames`, `selected`, `world` |
| `rotp_list_items` | none | `drops`, `checks`, `chests`, `playNote` |
| `rotp_list_seed_checks` | `show`, `area` | `counts`, `areas` (each with `opened`, `total`, `checks`), `note` |
| `rotp_list_sprites` | none | `sprites`, `boss`, `asleep`, `playNote` |
| `rotp_list_objects` | `kind` | `counts`, `objects`, `playNote` |
| `rotp_collect_items` | `place` | `drops` (each with `picked`, `method`, `stop`, `reason`), `left` (each with `reason`), `before`, `after`, `stranded` |
| `rotp_clear_screen` | none | `cleared`, `killed`, `survivors`, `drops`, `settledFrames` |
| `rotp_use_item` | `item`, `direction`, `frames`, `then` | `item`, `slot`, `direction`, `frames`, `then`, `before`, `after` |
| `rotp_action` | `action`, `direction`, `frames`, `then` | `action`, `button`, `direction`, `frames`, `then`, `effect`, `carrying`, `from`, `to` |
| `rotp_invincible` | `on` | `invincible`, `extraArmorPct` |
| `rotp_screenshot` | `name` | the game frame as a PNG image, `path`, `inline` |
| `rotp_wait_until` | `condition`, `frames` | `condition`, `met`, `frames`, `framesLeft` |
| `rotp_save_state` | `name`, `overwrite` | `name`, `id`, `replaced`, `picture` |
| `rotp_play_turn` | `commands`, `freeze`, `name` | the frozen frame with its HUD as a PNG image, `did`, `stopped`, `left`, `screen`, `link`, `facing`, `hearts`, `magic`, `rupees`, `dialogue`, `sprites`, `exits`, `picture` |

### Exits

`rotp_list_exits` lists every way out of the screen Link stands on: screen edges, doors, stairs, cave and house entrances, holes, the pits of a room that lead to another one, warp tiles, whirlpools, and the ways into the special areas (`special:386` for the river of the Zora, `special:back` for the way out). Each exit has:

- `id`, the same as long as Link is in the room or area, `screenId`, the screen or quarter it is on, and `label`.
- `kind` and `origin`, which say what the exit is, `side`, and `walk`, the pad direction that takes it.
- `tile` and `position`, where the exit is, and `standTile`, `standPosition` and `standFloor`, a free spot before it.
- `target`: `screenId`, `name`, `room`, `overworld`, `palace`. A field the data does not know is null. The name is the real shop or house, also when several of them share one room.
- `isMoved`, there when the seed leads this door elsewhere. `target` is then the real place behind it, in both directions, from the moment Link has used the door.
- `neverUsed`, there while Link has not used a moved door. `target` is null then, and the label says so too. The maps and the tracker know as much. `spoil_unused_doors: true` tells the places all the same. It is for a test of the seed itself, never for a run that plays.
- `state`: `open`, `locked-small-key`, `locked-big-key`, `bombable`, `shutter`, `switch-door`, `trap-door`, `needs-item`, `blocked` or `closed`. `open` means Link walks there and through it now. A door that a switch opened is `open`: the live tiles decide.
- `opens`, what opens a shut door, read from the room: the floor switch at a point (and the pot it is under), the enemies to defeat, the block to push, the statue to hold a switch with, a key, a bomb. Some doors take a small key on one side and the big key on the other; `opens` then names both. A door that is open only while Link looks away from it says so and names the direction to face. The bookshelf before the back door of the Sanctuary counts as shut until it has moved. A door inside one room is taken from the side Link is on, so `walk` can point away from the door's own side. For a shutter that opens by its torches, `opens` gives each torch, how many frames a torch burns, and how many frames are left on the ones that burn now.
- `inTheWay`, what stands between Link and the exit, in order, each with `kind` (`bush`, `pot`, `light-rock`, `push-block`, `bombable wall`, `shutter`, `raised-peg`, `deep-water`, `ledge`, `pit` and so on), `position`, `needs` (the item), `has` (whether he has it) and `opens`. `requirements` names the items he lacks. An empty list on a blocked exit means that no way on foot leads there from this part of the place.
- `reachable`, true when Link can walk there now (for a hole, when he can walk into it), `steps`, the walking distance in tiles, with 60 for a ledge jump, and `needsLedgeHop`, true when the way takes one.
- `sameRoom`, true for a door between two parts of one room.

The usual sequence is `rotp_stand_at_exit`, then `rotp_go_through_exit` with the same id. The second is refused while Link stands somewhere else. `rotp_go_through_exit` holds the direction until the screen key changes, and `matched` says whether the game arrived at `expected`. Its `reason` is `changed`, `passed` (a door inside one room), `dialogue`, `menu`, `blocked`, `frame-limit`, `time-limit`, `core-stopped`, `still-loading`, `link-dead` or `not-in-play`. A fall into a hole counts as a transition, and the call answers after the landing. Before a hole he is steered into it, also across, so `walk` is only the rough side there. While Link hops off a ledge or falls, the frames in which he does not move are not counted as `blocked`. On the far side he walks the few steps out of the doorway or off the stair, and `steppedOut` is the point he reached. `expected` is null for a moved door that was never used; a match names the place, a miss does not.

The game can act by itself at a stand tile: the big door of the castle opens as Link comes near, and play stops for that scene. `rotp_stand_at_exit` waits for it and answers with `to`, the place Link is at afterwards. Still on the same screen, the call is `ok` with a `note`, and `rotp_go_through_exit` is next. On another screen `transitionStarted` is true: the call is `ok` with `wentThrough: true` when that screen is the target of the exit, so `rotp_go_through_exit` is not needed, and it is a failed call when Link arrived somewhere else or the change has not ended.

A large outdoor area is loaded as a whole, and its four quarters are one ground to walk on. `quarters` lists them with `screenId`, `screenIndex`, `origin` and `linkIsHere`, and `exits` holds the exits of all four. The same `id` can exist on two quarters, so pass `screen` with the `screenId` of the exit; without it the exit of Link's own quarter is taken, and an `id` that several other quarters hold is refused with their names. `rotp_stand_at_exit` walks to an exit of any quarter. `rotp_go_through_exit` takes only an exit of the quarter Link stands on, and says so otherwise.

### Walking

`rotp_walk_to`, `rotp_stand_at_exit` and `rotp_collect_items` walk with real pad input. The route comes from the game's own movement code: the core moves a copy of Link from tile to tile, on both floors, and puts everything back. So the ways are the ones the game allows: under the walkways of a two storey room, through tunnels and doorways, up and down stairs, down a ledge, through water with the Flippers, and also when he starts in a doorway or on a stair. `walk.reason` is `arrived`, `nearest`, `blocked`, `no-path`, `screen-changed`, `dialogue`, `menu`, `held`, `not-in-play`, `frame-limit`, `time-limit` or `core-stopped`. `nearest` means Link's body does not fit at the point, so he stands on the closest tile that holds him. When a person or a thing stops him he looks for a way around it; `blocked` means there is none, and `walk.by` names what stopped him. `held` means a scene holds him, and `walk.by` names it. A route never leads into a whirlpool or a special area by itself; take the exit for that. With a big rock over his head Link cannot walk, and the call says to throw it first. A call that comes while he climbs a stair or a screen loads waits for the end first. `floor` picks the upper or the lower floor of a room where one lies over the other. `place: true` is the fallback: it sets the position in the same loaded area, after the game's own position check. All three reach every quarter of a large outdoor area, and `walk.aim` names the `screenId` its tile belongs to. A point outside the loaded area is refused with the world bounds of that area.

### Items and enemies

`rotp_list_items` reads the live pickups from the sprite table (`slot`, `kind`, `world`, `standAt`, `timer`, `floor`, `height`), the randomizer locations of the screen (`checkId`, `kind`, `name`, `apName`, `opened`, `tile`, `position`, `floor`, `reachable`) and the room's chests. A check with `somewhereInArea` is known only for the whole large area. A check with `filedUnder` belongs to another screen record that uses the same room. The place of a chest check comes from the chests of the room, and the place of a pot key is its pot. A person or an item that lies in the open is placed by its live sprite, once the game has started it. `reachable` says whether Link walks to it now, and `inTheWay` names what is between, as for an exit. A chest the room has not shown yet is not reachable and carries `hiddenUntil`: the floor switch at a point, the enemies to defeat, the torches to light. The Digging Game carries `dig` with the digs made and the spots dug, and its `position` is the nearest soil not dug yet. A shop shelf carries `shop` with the item and price on it now, both null until Link has seen that shelf, and `soldOut`. A disguised trap goes by what it looks like. A fairy pond carries `pond` with what it asks for. All its gifts are listed, the later ones without their price until the one before is taken, and the item of a gift only once Link has it. `rotp_clear_screen` uses the kill-all cheat in three rounds of 20 frames, so an enemy that appears late dies too and the drops appear. Sleeping enemies and a Wallmaster that holds Link die with them. A survivor that nothing hurts at the moment carries `why`. `rotp_invincible` sets the damage-taken rule of the cheat console to full armor; the rule holds until it is turned off.

`rotp_collect_items` moves Link to each pickup, so the game's pickup code runs. He walks to the nearest one first, over the whole loaded area, and never over a stair or warp tile. A drop still in the air is waited for until it lands. A drop he cannot walk to never stops the others: it comes back in `left` with a `reason`, such as the pit or the wall between it and the closest spot he walks to. With `place: true` each drop left after the walk is tried by position: Link is set on it, or beside it when it lies over a pit or in a wall, on the same screen and only where the game's own position check accepts him. When he could not walk away from there, he is set back to where he stood. A drop with no such spot stays in `left`. `stranded` appears when he could not be set back, because a text box opened for example, and its `home` is the point to pass to `rotp_walk_to` with `place: true`. A drop that faded before he touched it is listed with `picked: false`. The call is `ok` only when every drop was picked.

`rotp_list_sprites` names every sprite in play with its position, height above the ground and health, and lists under `asleep` the sprites of an outdoor area the game has not started yet. An enemy carries `hits`, the blows left with the sword Link holds, or `hurtBy` when the sword does nothing. `boss` is the fight that is on: `phase` of `phases`, `hitsLeft` where the game counts blows (Blind), a `note` that says what the phase asks for, and its `parts`. `rotp_list_objects` reads the live tiles: bushes, rocks, signs, pegs and warp tiles outdoors; pots, blocks, torches, floor switches and crystal barriers in a room. `needs` names the item an object asks for, and `sides` holds the reachable spots next to it with the direction to face. A `kind` that does not exist is refused with the list of the valid ones.

### Buttons

- `rotp_use_item` is for a Y item: `bow`, `boomerang`, `hookshot`, `bombs`, `powder`, `mushroom`, `fire-rod`, `ice-rod`, `bombos`, `ether`, `quake`, `lamp`, `hammer`, `flute`, `shovel`, `net`, `book`, `bottle`, `somaria`, `byrna`, `cape`, `mirror`. It selects the item the way the HUD in use does, then holds Y, so it works with every HUD. With the original HUD it goes through the item menu, by the shortest way over the rows and columns. With Majora, Modern, Modern Stream, Compact and Relic no menu opens: the item becomes the active one, as a press of its own button makes it, and `bottle` takes one with something in it. In a seed Link can own both items of a shared slot, such as the shovel and the flute. When the original menu shows the other one, the tool swaps them with A.
- `rotp_action` is for a named move: `sword`, `spin`, `dash`, `lift`, `throw`, `interact`. A `direction` turns Link first, and the button follows only once he faces that way. `throw` waits until a big rock is raised.
- `rotp_press` is for any other button sequence.
- `rotp_wait_until` runs frames until `play`, `dialogue`, `dialogue-closed`, `transition-done` or `item-text` holds, 600 frames at most unless `frames` says otherwise. `play` does not hold while Link sleeps in his bed or while a scene holds him, and a miss says what is in the way (a text box still open, for example).

### Flying

`rotp_fly` with a `landing` from 1 to 9 does what a player does with the flute: it selects and plays it, waits for the bird, moves the number on the map, presses A and answers when Link stands on the ground, with the screen reached in `to`. The numbers are those of the map: 1 Death Mountain, 2 the witch's hut, 3 Kakariko, 4 Link's house, 5 the cul-de-sac south of the Eastern Palace, 6 the Desert of Mystery, 7 the Great Swamp, 8 the south-east shore of Lake Hylia, 9 the light side of Turtle Rock. The ninth is there only with the option Ninth landing place, once Turtle Rock is open, and not in a seed with flight rules of its own. With the map open already it goes on from there. `selected` is the number it flew to.

In a seed with the option Flying, `world` picks `light` or `dark`, and the same numbers stand for the same spots of the Dark World. Without `world` it is the one Link is in. On the game's own map L, R and Select turn to the other world, and the arrows go on into it after the last number.

It is refused with the reason indoors, in the dark world without that option, for a place the seed does not offer, in a special area, without the flute or with one that has not woken the bird, as a bunny, with something in hand, and while a text or a scene holds Link. While the map is open, `state.birdMap.selected` is the number under the cursor.

### The checks of the seed

`rotp_list_seed_checks` lists the checks of the whole seed by area, as the running save has them. `state` is `opened`, `open-now` (the logic of the seed says Link can reach it with what he has), `after-step` or `closed`. `after-step` means that a story step Link can do now opens it, such as bringing the smiths together again; `opens` names that step, and `open-now` lists these checks too. `show` picks `left` (the default), `open-now`, `opened`, `shops` or `all`, and `area` keeps the areas with that text in their name. `counts` covers the whole seed every time. Every good of a shop shelf is a check of its own with `shelf`: its `place` on the shelf, `item` and `price` once Link has seen it lie there, `bought` and `onSale`. A tool call made while Link is in the shop counts as seen. The list forgets that when the app closes, and learns it again on the next visit. A disguised trap goes by what it looks like until it is bought. The item behind any other check is not told. What lies behind a moved door counts as `closed` until Link has used the door. `note` then says how many moved doors within reach were never used, without telling which ones or where they lead.

### When Link does not obey

`state.heldBy` names what holds Link while the pad does nothing: the item he holds up, a medallion, the scene of the catfish or of a maiden, a Wallmaster. It is null when the pad works. The tools that move him refuse with the same words.

### Saving

`rotp_save_state` writes a named manual save into the profile that is playing, and `--auto-state=<name>` loads it on a later launch. It refuses a name that exists unless `overwrite` is true, and it never touches a quick slot.

### Pictures

`rotp_screenshot` returns the game frame as an image while the window stays hidden, and saves the whole window as `<name>.png` under `Data/screenshots` of the instance's user data. The bridge's built-in `screenshot` tool returns the whole window as an image.

### Playing by looking

`rotp_play_turn` runs a few commands, pauses the game and answers with the picture of that frame. The game stands still until the next call, so there is time to look at the picture and choose the next commands.

`commands` is a JSON array as text, 30 entries at most. A longer or unreadable list is refused with `NOTHING WAS DONE` and the reason. An empty list is just a look. Each entry is one of these:

| Command | Works as |
|---------|----------|
| `{"press":"A","frames":3,"then":0}` | `rotp_press` |
| `{"wait":30}` | that many frames with nothing held |
| `{"walkTo":{"x":100,"y":200}}` | `rotp_walk_to` without `place` |
| `{"use":"lamp","direction":"up"}` | `rotp_use_item` |
| `{"action":"sword","direction":"up"}` | `rotp_action` |

The list stops early when a text box or a menu opens, the screen changes, Link is hurt, a command is refused or the 10 seconds are over. `stopped` gives the command, counted from 1, and the reason.

The game stays paused until the next tool that drives it, and that tool leaves it paused. When Link died in an earlier turn, `press` and `wait` run on, so the death ends and the menu after it can be answered. `freeze: false` lets it run again. The tool also answers in the Triforce room, the ending and the title, where `press` and `wait` are the only commands. A look runs one frame to redraw the screen. A fade or a screen change is run to its end before the picture is taken.

`sprites` are the 8 nearest as `[name, x, y, health]`, with `hostile` after an enemy. `exits` are the 8 nearest as `[id, x, y, state]`, without the edges between the quarters of one area. `boss`, `heldBy` and `birdMap` appear while there is one. A point of the picture is in the world at `origin + pixel / scale`. The picture is saved as `<name>.png` under `Data/screenshots`, `rotp-turn.png` by default. The CRT filter can bend the picture, so positions near its edges are then approximate.

One call with a walk and a swing:

```json
{ "name": "rotp_play_turn", "arguments": { "commands": "[{\"walkTo\":{\"x\":2296,\"y\":8632}},{\"action\":\"sword\",\"direction\":\"up\"}]" } }
```

### What each tool needs

| Tools | Needs |
|-------|-------|
| all eighteen | Developer Tools on for the profile (an automation launch creates its profile with it on), a game in play |
| `rotp_list_exits`, `rotp_stand_at_exit`, `rotp_go_through_exit`, `rotp_walk_to`, `rotp_list_items`, `rotp_list_objects`, `rotp_collect_items`, and the `exits` and `walkTo` of `rotp_play_turn` | the navigation data option of the developer tools |
| `rotp_clear_screen`, `rotp_invincible` | cheats on with their combat category |

With an option off the tool answers with the reason and changes nothing.
