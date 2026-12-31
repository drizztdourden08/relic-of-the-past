<!-- @layer docs @kind doc -->
# The proof of a race

A race writes down what decides it. A second core plays that log again without a window and must reach the same memory every second. The game core has no clock and no chance of its own, so the same start, the same buttons and the same calls of the app give the same run, byte for byte.

The result stands in the run's record (`proof`), as one line on the Race page and in the app log: confirmed, different from frame N, or not checked. It accuses nobody, and nothing else in the app acts on it.

## What the log holds

A race has one log, `race-proof.bin` in the profile's folder, zipped. Each start of the app adds a part.

| Part of the log | Content |
|---|---|
| Start | settings file, save file, player sprite |
| Calls | every call of the app that can change the game, with its place in time and its data |
| Buttons | one word per tick: buttons, frames in the tick, whether music plays; equal ticks are counted |
| Checks | every 60 ticks: a 32 bit hash of the work memory and the save memory, the frame, the real time since the last one |
| Own settings | the player's settings file at the start; the race overrides every setting it fixes |
| Mods | the checksum of the engine that runs their rules, and per mod its version, the text of its rules, the places they may answer in, its settings and the numbers of its own lines of text; also what the rules remember for the save files that were there at the start |
| Marks | the hashes the lobby sent back during the race, with the server's time, for this player and the others |

The hash leaves out byte 0x128, which only the drawing clears and no wide or normal picture reads.

## The parts in the code

- `core/wasm-build/emscripten_replay.c`: the recorder in the main loop, the start without a window (`WasmReplayInit`) and the replay step (`WasmReplayTicks`). It is off outside a race.
- `ZeldaViewStep` in `core/zelda3/src/zelda_rtl.c`: the part of a draw the game reads back, without the picture. A frame that is not drawn runs it, so the game reads the same view values on every machine. Only a race runs it, and Vanilla Safe never does.
- `packages/run-proof`: the groups of the core's calls, the recorder around `ccall`, the log format and the check. No app and no Node in it.
- `apps/desktop/src/game/race-proof`: begins the log with the core, saves it every minute and at each save of the game, ends it before the seed is taken away, and runs the check in a worker when the race is finished or given up.

## The setup comes from the race

The check does not believe the setup in the log. It builds the setup again from the race: the seed, the options, the rules, the packs and the ROM's own files.

- A hidden page of the app (`apps/desktop/src/race-setup`) runs the app's own start code a second time with the race and the player's own settings, against a core of its own, and records the calls. The page has its own module state, so the running game notices nothing. It can only read files, through the page that opened it.
- The placement must have the hash the race names, otherwise the run is not checked.
- The setup in the log must have the same last value in every slot (`setup/first-other-slot.ts`). A difference is a finding at frame 0. Lines of the settings file and bits of the gate words that the race leaves to the player do not count.
- Settings the race leaves to the player may change during the run. `race-setup/free-bits.ts` tries every free switch and the choices in `own-choices.constants.ts`, and the bits they move count as free. A new choice that changes a word of the core has to be added there.
- The first part must start without a save.
- The setup of a part ends when the race runs and its items are placed. After a restart the game may run some frames before that.

A race whose items come from an Archipelago room cannot be built again this way and is not checked.

## The rules of mods

The check opens the rules of the logged mods beside its own core, and the logged call that turns them on does so at the same tick. Rules have no clock and count their steps, so they answer as they did in the race, and a mod that was stopped in the race stops at the same step again. What a rule does (give an item, put a sprite down) is no call in the log: the rules do it once more themselves.

The race names its mods. Another mod, version, text or setting in the log is a finding at frame 0, and so is a memory of the rules that no part before has left behind. While a race is recorded, the list of mods and their settings stand still.

Races refuse all mods today, so nothing writes this part of the log yet.

## The marks in the lobby

Every 30 seconds the app hashes its log up to the last check and sends the first 40 digits as the `text` of its progress report, for example `proof1 0 1800 <40 digits>`: the part, the tick, the hash. The Archipelia server signs nothing, but it stamps the time and hands the report to every racer, and each app keeps what it receives. A log that is made or changed after the race has other hashes than the ones the others hold.

The check compares the player's own marks with the log. The marks of the others are kept for a later comparison between racers, which does not exist yet.

## Groups of calls

`callGroupOf` puts each export of the core into one group.

| Group | In the log | In the check |
|---|---|---|
| read, quiet, pad, memory | no | they change nothing, or the ticks hold them |
| play | yes | played again |
| own | yes | played again, and not compared with the setup: what the player's interface draws, where a mouse or a finger points in the file select, the typed name, the time of the world |
| setup | yes | played again; a new value after the start is a changed setting |
| never | yes | after the start it is a finding of its own |
| grant | yes | an item handed out by the app; after the start it is a finding, because the items of these races lie in the game |

An export that nobody listed is logged and played again too, and the verdict is then "not certain" with its name, never "different". An honest race can come out like that, so a new export goes into the file of its group in `packages/run-proof/src/calls/table/` in the same change. The build of the core names every call that is missing there, and GitHub refuses the change.

## What the check says

`confirmed`, `slow`, `different` or `unchecked`. `slow` means confirmed as well: the replay is the same, but the game fell below 85 percent of its speed for ten seconds. A weak or busy computer does that too, so it is only a remark. A finding names the part and the frames.

| Finding | Meaning |
|---|---|
| memory | the replay reached another memory between these two checks |
| forbidden | a call of the group `never`, such as a loaded state or a teleport |
| settings | a setting the race fixes got another value |
| slow | ten checks in a row took more real time than the frames in them, at less than 85 percent of the speed |
| start | the first part starts from a save |
| setup | the setup in the log is not the one of the race |
| mark | the log has another hash than the one sent to the lobby |
| save, head, no-setup, no-mark | a part starts from a save the part before never had, the race, the core or the game data is another one, the setup could not be built, or the log ends before a mark: not checked |

## Limits

- It proves that these buttons give this run. It does not prove that a person pressed them.
- The marks show that the log existed during the race. A program that plays in real time leaves good marks too.
- Marks need an Archipelia race whose standings are visible while it runs. With hidden standings the server hands on only the last mark, when the player or the race is done. A race alone or in an Archipelago room has none, and the check says so with 0 marks in the app log.
- The player's own app does the check. Another racer's app does not check it yet: the logs are not exchanged.
- Another build of the core cannot check a log. An old race needs its old core.
- A changed value that the game itself puts back before the next check is not seen. One example is the rupee counter on the screen, written without the purse behind it. The memory is then the same as before, so nothing is gained.
- Only recorded, checked runs of random play and short runs in the app were tried, no run by a person from start to finish. Also not tried: a music pack, a language of its own, items from a room, Android.
