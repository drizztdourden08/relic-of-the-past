<!-- @layer docs @kind doc -->
# Code notes: packages/race-lobby

Facts about `packages/race-lobby` that the code cannot say on its own. Each heading names a file or folder by its path from the repository root.

## packages/race-lobby/src/block/shared-race-of.ts

- The rules of a race travel as one sealed block, the canonical text of the race setup. An Archipelia server stores it and passes it on, and never reads it.
- The block holds the seed, so every racer's app has it. The facts beside the block are open to the server: the hash of the ROM, the race code, and whether the extra dungeon is in. All of them are always sent, because an Archipelia server that has our world refuses a setup with a missing fact.

## packages/race-lobby/src/check/

- The app version is checked first, because another version may not be able to read the block. The race code is computed again from the block and compared with the fact.
- The items are checked later, when the profile is made: the app rolls the seed and compares the result with the race.

## packages/race-lobby/src/identity/is-race-sign-text.ts

- The key of a player signs only texts that start with the protocol's own first line and a race message type. The main process holds the key and refuses every other text, so a page that reaches the bridge cannot get anything else signed.

## packages/race-lobby/src/port/

- The types are the ones of the lobby client in `brock-randomizer` (`openPlayLobby`, `joinPlayLobby`), as far as the app uses them. The app asks for the client in one place, `apps/desktop/src/game/race-lobby/race-lobby-port.ts`.

## packages/race-lobby/src/world/

- This is Relic of the Past's Archipelia world, one file of plain data that tells an Archipelia server how our game races. The build writes it to `build/archipelago/archipelia.world.json`, beside the apworld it names. A server owner puts it into a folder of its own under the server's `worlds` data folder, and installs the apworld.
- It lists no options. The server reads them from `data/options.json` of the named apworld, and only when the version is the same. The app sends the options that differ from the default, so the server can check and show them. More than 64 changed options are not sent, the limit of the protocol. When the server refuses the options, the app opens the race without them, because the sealed rules hold them all.
- It offers a race on the lobby's own room and in Archipelago rooms. For the second kind the server writes the player file from the options, and `pre_rolled` must be one of them, packed (integrations/archipelago/README.md).
- It offers a race on the lobby's own room and in Archipelago rooms. For the second kind the server writes the player file from the options, and `pre_rolled` must be one of them, packed (integrations/archipelago/README.md). The app does not open such a race yet, because the lobby client does not pass on the address of the room.
- A server asks every play for every fact the file declares, and refuses a fact it does not know. So `wholeFactsOf` fills in the facts a play has no value for, and hide and seek and playing together open through it. A server without this file takes any fact.
- An older copy of the file does not know the fact `world`. A race tries again without it (`olderFactsOf`); the other two plays are not in an older copy at all.
- `checkWorld` of the lobby protocol checks the file in the build, so an invalid world stops the build.
- The labels are English, because the format has one text for each.

## packages/race-lobby/src/hosted/

- A hosted race is a race of an Archipelia lobby that runs in Archipelago rooms the server makes. The host sends the seed and all options in the packed `pre_rolled` block, and the sealed race rules carry the same seed, so every app builds the same profile before a room exists.
- The room comes with `state.started`, for each racer his own address and slot. The app writes both into the online profile (`apps/desktop/src/shell/useHostedRoom.ts`), which also reconnects a game that already waits at the start. After a restart of the app or the server the message comes again, and an address that did not change is left alone.
- On the server's own computer the room is reached through `localAddress`, because the network address of a computer is not always open to itself.
- The server counts the checks and sees the goal in the room by itself and refuses reports about them, so the app only tells start, pause and forfeit. The number of checks in all is not known there.
- Late players cannot join: a slot exists only for those who are in the lobby at the start.
- A room that could not be made ends the lobby for good. The host makes a new race.
