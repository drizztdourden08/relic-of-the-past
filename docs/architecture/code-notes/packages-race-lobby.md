<!-- @layer docs @kind doc -->
# Code notes: packages/race-lobby

Facts about `packages/race-lobby` that the code cannot say on its own. Each heading names a file or folder by its path from the repository root.

## packages/race-lobby/src/block/shared-race-of.ts

- The rules of a race travel as one sealed block, the canonical text of the race setup. An Archipelia server stores it and passes it on, and never reads it.
- The block holds the seed, so every racer's app has it. The facts beside the block are open to the server: the hash of the ROM, the race code, and whether the extra dungeon is in.

## packages/race-lobby/src/check/

- The app version is checked first, because another version may not be able to read the block. The race code is computed again from the block and compared with the fact.
- The items are checked later, when the profile is made: the app rolls the seed and compares the result with the race.

## packages/race-lobby/src/identity/is-race-sign-text.ts

- The key of a player signs only texts that start with the protocol's own first line and a race message type. The main process holds the key and refuses every other text, so a page that reaches the bridge cannot get anything else signed.

## packages/race-lobby/src/port/

- The types are the ones of the lobby client in `brock-randomizer` (`openPlayLobby`, `joinPlayLobby`), as far as the app uses them. The app asks for the client in one place, `apps/desktop/src/game/race-lobby/race-lobby-port.ts`.

## packages/race-lobby/src/stand-in/

- A small client that is there until the one of `brock-randomizer` is released. It does not connect again by itself and keeps no waiting reports, so it is not meant for real races. The folder goes away with the change of `race-lobby-port.ts`.
