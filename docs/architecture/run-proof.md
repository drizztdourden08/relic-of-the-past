<!-- @layer docs @kind doc -->
# The proof of a race

A race writes down what decides it. A second core plays that log again without a window and must reach the same memory every second. The game core has no clock and no chance of its own, so the same start, the same buttons and the same calls of the app give the same run, byte for byte.

This first version is silent. The result goes into the run's record (`proof`) and into the app log, and no screen shows it.

## What the log holds

A race has one log, `race-proof.bin` in the profile's folder, zipped. Each start of the app adds a part.

| Part of the log | Content |
|---|---|
| Start | settings file, save file, player sprite |
| Calls | every call of the app that can change the game, with its place in time and its data |
| Buttons | one word per tick: buttons, frames in the tick, whether music plays; equal ticks are counted |
| Checks | every 60 ticks: a 32 bit hash of the work memory and the save memory, the frame, the real time since the last one |
| Free bits | the setting bits the race leaves to each player |

The hash leaves out byte 0x128, which only the drawing clears and no wide or normal picture reads.

## The parts in the code

- `core/wasm-build/emscripten_replay.c`: the recorder in the main loop, the start without a window (`WasmReplayInit`) and the replay step (`WasmReplayTicks`). It is off outside a race.
- `ZeldaViewStep` in `core/zelda3/src/zelda_rtl.c`: the part of a draw the game reads back, without the picture. A frame that is not drawn runs it, so the game reads the same view values on every machine. Only a race runs it, and Vanilla Safe never does.
- `packages/run-proof`: the groups of the core's calls, the recorder around `ccall`, the log format and the check. No app and no Node in it.
- `apps/desktop/src/game/race-proof`: begins the log with the core, saves it every minute and at each save of the game, ends it before the seed is taken away, and runs the check in a worker when the race is finished or given up.

## Groups of calls

`callGroupOf` puts each export of the core into one group.

| Group | In the log | In the check |
|---|---|---|
| read, quiet, pad, memory | no | they change nothing, or the ticks hold them |
| play | yes | played again |
| setup | yes | played again; a new value after the start is a changed setting |
| never | yes | after the start it is a finding of its own |

An export that nobody listed falls into `play`: it is logged and played again, so a forgotten one cannot break the proof of an honest run. A new export that cheats has to be listed as `never`.

## What the check says

`confirmed`, `different` or `incomplete`. A finding names the part and the frames.

| Finding | Meaning |
|---|---|
| memory | the replay reached another memory between these two checks |
| forbidden | a call of the group `never`, such as a loaded state or a teleport |
| settings | a setting the race fixes got another value |
| slow | ten checks in a row took more real time than the frames in them, at less than 85 percent of the speed |
| save, core | a part starts from a save the part before never had, or the core or the game data is another one: incomplete |

## Limits

- The setup is taken from the log. The start of a race is guarded by the race code, but a log made by hand could hold another setup. The next step is a checker that builds the setup from the race itself.
- It proves that these buttons give this run. It does not prove that a person pressed them. For that the lobby needs a hash of the log during the race.
- Another build of the core cannot check a log. An old race needs its old core.
- A changed value that the game itself puts back before the next check is not seen. One example is the rupee counter on the screen, written without the purse behind it. The memory is then the same as before, so nothing is gained.
- Only recorded, checked runs of random play and short runs in the app were tried, no run by a person from start to finish. Also not tried: a music pack, items from a room, Modern controls, Android.
