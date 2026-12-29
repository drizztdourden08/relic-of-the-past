<!-- @layer docs @kind doc -->
# Code notes: packages/run-record

Facts about `packages/run-record` that the code cannot say on its own. Each heading names a file or folder by its path from the repository root.

## packages/run-record/src/clock/

- Real time is the sum of the sittings. A sitting opens when a file is entered or one of its states is loaded, and closes when the app, the profile or the game session closes. Nothing counts between two sittings, so a closed app or a sleeping computer adds no time.
- Game time is the frame count of the core divided by 60.0988, the frame rate of the console. The frame count never goes down: a loaded state keeps the count the run had reached.
- The penalty of a state load is added to both shown clocks and is kept apart in `penaltyMs`, so a reader can remove it.

## packages/run-record/src/record/recover-run.ts

- A run found open at start was not closed by the app: the window was closed before its save arrived, or the app crashed. The open sitting is closed at the last real time that was written, the run goes on a break and gets the `crash` mark. The record is written every 10 seconds, so at most that much real time is lost.

## packages/run-record/src/events/apply-run-event.ts

- A finished or given-up run is locked: every later event is ignored, so its times and its code cannot change.
- A state load takes the split list reached by the state, because the player is back before the later splits. The counters, the penalty and the marks only grow.

## packages/run-record/src/code/

- The code is a chain: each log entry is hashed together with the link before it, and the first link holds the setup (app, core, ROM, options, seed, split list, rules). A change to any entry changes every later link and the final code.
- The chain holds no secret, so it shows that a file is whole and was not edited by hand. It is not proof against a player who rebuilds the chain, and no text in the app says "verified".
- The build that plays a run is a log entry of kind `build`, not a field of the setup, because a run can go on in another build after an update. It is written when a run opens or is taken up again and the build differs from the last one. A hash of null means a development build. A run from before these entries has none, and its card shows no build.
- `sameCode` reads a typed code the way a person copies one from a video: no dashes, any case, and the look-alike letters O, I and L taken as 0 and 1. The alphabet of the code has none of those letters, so no two codes meet.
- `checkRunFile` gives the card facts with the time frozen at the stored one, so a file of a run on a break shows the time it had when it was saved.
- `createSha256` is written in plain TypeScript because the package runs in the renderer, in node and on a site with the same result and no async call. The store site uses the same code for a pack that is too large for `crypto.subtle.digest`.

## packages/run-record/src/card/

- The seed code covers the seed and the options and nothing of the run, so two players with the same seed see the same code before they start. A local seed is fixed by its name and its options. An online room does not tell the app the placement, so its code covers the seed name of the room and the options of the slot.
- `seedCardFacts` takes only the four setup fields it reads, so the card of a profile can be built before a run exists.
- The card facts hold no player, slot or profile name.

## packages/run-record/src/store/

- The index maps each of the three save files to its run and keeps a hash of the save bytes. A file whose hash differs from the one the run last saw was changed outside the run, and the run gets the `save-edited` mark.

## packages/run-record/src/splits/

- A split list is app data, not run data. A run copies the active list into its setup when it starts, so the list in a record never changes and an edit reaches only the next run.
- The finish split is put last by `withFinish` after every edit and every read, so no stored list and no edit can lose it or move it.
- A switched off split stays in the list with `off` set. `runSplitsOf` leaves it out of the run and strips the field, so the setup of a run, and with it the run code, holds only the splits that count.
- The default list is stored with an empty name. The app shows its translated name, and a stored file without the default list gets it back on read.
