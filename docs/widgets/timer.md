<!-- @layer docs @kind doc -->
# Timer Widget

The run timer times a save file from its first frame to the end of the game. It has no start, stop
or reset button: the clock follows the file you play.

## Turning it on

The choice is made when a profile is created, on the Timer step, and can be changed later under
Gameplay, Run Timer. The same step sets the rules of the profile:

| Rule | Off means |
|---|---|
| Allow save states | saving and loading a state is refused |
| Penalty per state load | no time is added (0 to 300 seconds can be set) |
| Allow Turbo | the Turbo shortcut does nothing |
| Allow cheats | cheats stay locked |

With the timer off the rules do nothing and the game plays as before.

## The two clocks

- **Real time** counts while the file is being played. It waits while the app is closed, while the
  profile is closed and while the computer sleeps. Each period of play is one sitting, and the widget
  shows how many there were.
- **Game time** counts the frames the game ran, at 60.0988 frames per second.

Loading a state never turns either clock back. Each load is counted, marks the run, and adds the
penalty of the profile to both clocks.

## What the widget shows

The large clock, the other clock under it, then the number of sittings, deaths and state loads, the
penalty when there is one, and the run code. A run that waits shows "On a break" with the file to
open. A finished run shows its gap to the best time of the same seed and split list.

The gear menu picks which clock is large, hides the run code, and holds **Give up this run**. Giving
up ends the run and starts a new one at zero on the same file, marked as started late.

## State counters on every profile

Saved and loaded states are counted on every profile, with the timer on or off. The profile's Home
tab shows both numbers.

## Marks

A run carries a mark for each thing that makes it differ from a plain run: states loaded, Turbo
used, cheats available, developer tools on, a save file that changed outside the run, a late start,
a copied file and a crash. A mark cannot be removed.

> The record and its rules are in `packages/run-record/`, the frame clock in
> `core/game-hooks/run_clock.c`, the session glue in `apps/desktop/src/game/run/`, the store in
> `apps/desktop/src/stores/run-store/` and the widget in `apps/desktop/src/views/TimerWidget/`.
