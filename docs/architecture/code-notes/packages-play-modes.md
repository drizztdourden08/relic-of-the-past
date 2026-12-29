<!-- @layer docs @kind doc -->
# Code notes: packages/play-modes

Facts about `packages/play-modes` that the code cannot say on its own. Each heading names a file or folder by its path from the repository root.

## packages/play-modes/src/hide-and-seek/

- The package imports nothing: no other `@rotp` package, no clock, no random source. Time comes in with each event and chance comes from the seed text, so the app and a server get the same result from the same events.
- What a server without the game can run, because it is only numbers and texts: `rules/`, `game/`, `round/`, `points/`, `picture/step-at`, `picture/ms-to-next-step`, `picture/clues-at-step`, `found/next-find-watch`, `found/count-close` and `found/may-hider-be-at`. A place is compared, never understood.
- What needs the game: filling a `Spot` from the running core, the kind and region of a hiding place for `mayHideIn`, whether ground can be walked to for `lastGoodGround`, the words of a clue, the distance for `warmthOf`, the picture that `pieceOfStep` cuts, and carrying out `items`, `enemies` and `flyInBothWorlds`.

## packages/play-modes/src/hide-and-seek/rules/

- `parseHideRules` builds a new object from the fields it knows, so an unknown field of a sender never travels on. Each refusal has the field, a reason code and the limit. The app turns the code into a sentence.
- A piece size is a count of game pixels or `whole`. The game's picture is 256 to 1024 pixels wide, so no number means the whole picture on every screen. `growingSizes` grows by the same factor each step, up to 224, the lowest height of the picture.
- `everybody` with `same` is refused, because one player hides forever and the game has no end. Words without a clue are refused too.

## packages/play-modes/src/hide-and-seek/game/

- Every event first lets the time pass up to its own moment: the end of hiding, the end of the round and the end of the wait for a lost player run in the order they were due. A server that is asleep for a minute gets the same result as one that ticks. A moment before the last one counts as now, so the order of finding is the order of arrival.
- A lost connection counts as leaving after 60 seconds. Until then the round waits for that seeker, and a hider who comes back goes on hiding.
- Somebody who comes during the hiding time seeks along. Somebody who comes later watches until the next round, because the others have clues and time ahead.
- A round that ends before the seeking began gives no points and does not count as a round.
- With `last-finder` the last one in the order of finding hides next. When nobody found the hider, the next one is drawn from the others by the seed: a hider nobody finds would hide forever otherwise. When everybody has to hide once, the ones who hid already are passed over, from the last finder backwards.

## packages/play-modes/src/hide-and-seek/points/

- By place: the first gets as many points as there were seekers at the start of the seeking, each later one a point less. The number does not change when a seeker leaves.
- By time: one point for each picture step that was left, the running one included. That works without a time limit, and it pays for having needed fewer clues.
- Only the first: the same number the first place gets, and nothing for the others.
- The hider gets a point for each full minute until the first one found him, or a point for each seeker who stayed and never came. A hider who leaves gets none.

## packages/play-modes/src/hide-and-seek/picture/

- Steps count from 1, as the screens show them.
- The spot of a round is stored as a share of the width and the height, so it holds when a window changes its shape. Each piece holds the piece before it, also at the edges of the picture.

## packages/play-modes/src/hide-and-seek/found/

- `Place` has the shape of the plan for playing together. `firm` is false while the game changes the screen. `entrance` is set only for a room that several houses share, and null otherwise. Two players in one dungeon room would count as apart if they came in by different doors.
- Near counts the wider of the two distances between the players, in tiles of 16 pixels. Touching is one tile. A wall between them is not seen here.
- After a change of screen the hider cannot be found for 5 seconds. A seeker who changes the screen has no wait, or he would stand beside the hider for 5 seconds.
- `SHUT_ROOM_GROUPS` names every room no seeker can walk to, grouped by the reason, and `mayHideIn` refuses them all. `lastRoom` has no way out. `noWayIn` has no door that leads in. `caneOnly` is crossed only on platforms the cane makes. `blockedHole` needs a fall through a hole that stands behind blocks. `optionalPalace` is a palace that exists only when its own option is on. A room outside the list can still hold ground nobody reaches, which is what `lastGoodGround` is for.

## packages/play-modes/src/hide-and-seek/table/

- A table is the setup of a game and the ordered list of what happened. Every app replays the list and gets the same game, so nothing but the list travels.
- Only the host adds to the list. The others ask, and `answerAsk` decides: the host alone starts and stops, the hider alone says that he is hidden and who found him, and a round starts by itself when everybody is ready. A server can take the place of the host with the same function.

## packages/play-modes/src/hide-and-seek/lobby/

- The table as rows of a lobby's event list, and the options a lobby needs from the rules. `findRange` gets a few pixels more than the rule, because the sealed place lags behind a hider who walks.

## packages/play-modes/src/hide-and-seek/wire/

- The first byte `HIDE_MARK` keeps these messages apart from the ones of playing together, so both share one connection.
- A note is read field by field and refused as a whole when one field is wrong. The rules go through `parseHideRules`.

## packages/play-modes/src/hide-and-seek/piece/

- `GamePicture` holds the bytes as the core draws them: blue first, red third.
- A piece is a palette and one byte per pixel, packed with deflate. The game shows up to 256 colours at a time, and more only with fog or a fade. Then the low bits of the colours go first.
- `msToNextPiece` keeps the stream at 32 KB a second: small pieces go 5 times a second, a whole screen about 3 times.
- The unpacked length is known from the head, and a longer one is refused while it unpacks.

## packages/play-modes/src/hide-and-seek/referee/

- The hider's app judges, because it is the only app that knows both places. `mayGetPlace` says who may get whose place: the seekers send theirs to the hider, and the hider sends his only to a seeker in the same place or to one who already found him.
- A wall counts with touch and near. With the same screen it does not, because the rule asks for no more than being there.
