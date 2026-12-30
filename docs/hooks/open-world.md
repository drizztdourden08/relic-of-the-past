<!-- @layer docs @kind doc -->
# Open World Switches

The switches of a play mode in which the whole world stands open. A round sets them and clears them. No setting turns them on.

**Source:** `core/game-hooks/open_world*.c`, one file per kind of switch. **Wrapper:** `wasmSetOpenWorld` in `packages/game-core/src/bridge/open-world/`.

| Export | C signature | Notes |
|---|---|---|
| `WasmSetOpenWorld` | `void(int switches)` | A set of the bits below, 0 for the plain game. Takes effect with the next frame. |
| `WasmGetOpenWorld` | `int(void)` | The switches the last frame ran under. |

| Bit | Name | What it does |
|---|---|---|
| 1 | doors | Every door, shutter, lock and cracked wall loads as a plain doorway. |
| 2 | dam | The dam stays open through screen changes and flights. |
| 4 | noBarriers | The two shelves, the woodcutters and the barrier of the tower stay away. |
| 8 | noEnemies | No enemy, boss or trap comes into play. People, signs and items stay. |
| 16 | noHarm | A touch or a fall takes nothing and moves nobody. |
| 32 | darkFlute | The flute calls the bird in the dark world too. |
| 64 | floors | Crystal pegs lie down, cracked floors are open, push blocks are gone. |
| 128 | noLastRoom | No fall leads into the last room, which has no way out. |

## One recorded byte

The switches live in the WRAM byte `kRam_OpenWorld`. It is written through the same table as the cheat bytes, so a replay repeats it and the format of a save state stays as it was. The wish itself is kept outside the save state, so it holds through a state load. Under Vanilla Safe the byte is 0.

With the byte at 0 every hook hands back what the game gave it.

## When a switch takes effect

Doors, floors and blocks are read while a room loads, so the room on the screen keeps its own until it loads again. The other switches work from the next frame.

## What a round may read

The reads and the teleport of the developer tools (`dev_teleport_state.c`, `DevTeleport_Gate`) and the navigation reads (`NavQueryGate`) are also open while any switch of the open world is on. A round needs them to see where Link stands and to put a hider back, and its players have Developer Tools off. Under Vanilla Safe the byte is 0, so nothing opens.
