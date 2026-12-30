<!-- @layer docs @kind doc -->
# Code notes: packages/run-proof

Facts about `packages/run-proof` that the code cannot say on its own. The whole flow is in [run-proof.md](../run-proof.md).

## packages/run-proof/src/record/create-part-recorder.ts

- The recorder replaces `ccall` and `FS.writeFile` of the running core. It must be in place before the first call of the setup.
- A number that is the address of memory the app holds from `malloc` is logged with the bytes behind it. The check lends the same bytes to its own core and frees them after the call.
- Two tables are written straight into fixed memory of the core before their call. Their address is the same in every core of the same file, so the log keeps address and bytes.

## packages/run-proof/src/calls/table/

- Every call of the core stands in exactly one group. A new export goes into the file of its group.
- `play`, `setup` and `own` are recorded and replayed. `setup` is compared with the setup of the race and may not change after the start. `play` is compared with the setup as long as the setup runs. `own` is what the player's interface draws and does by itself, and is not compared.
- `read`, `quiet` and `pad` leave no line in the log: they read, draw, or are kept by the core itself.
- `WasmFileSelectPress` is `pad`: the core adds the press to the buttons before the tick is written down, so the log already holds it. The pointing calls and the name calls change memory by themselves, so they are `own`.
- `WasmGetHeroPose` and `WasmNextLandTiles` work on the game's memory and put it back whole. They count as `read`.
- `never` and `grant` show that a run was tampered with. `test` is for the headless probes; the app does not call them.
- A call in no group is replayed too. It makes the verdict "not certain" with its name, never "different". In development the app writes a warning with all such names when a game starts.

## packages/run-proof/src/check/replay-part.ts

- After every check the replay writes its save file and keeps a hash of it. The next part has to begin with one of these saves.

## packages/run-proof/src/check/slow-spans.ts

- A check in which the game was paused does not count, and neither does the time before the start.

## packages/run-proof/src/marks/log-up-to.ts

- The head of the log is written field by field. The hash covers the text of the head, and a log that was saved and read again holds its fields in another order.

## packages/run-proof/src/setup/setup-values.ts

- The gate words are written again and again while the setup runs, and how often depends on timing. Only their last value counts. The calls of the group `own` are sent when the interface draws its menu or its maps, not by the setup, so they are left out.
