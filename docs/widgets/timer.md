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

Between the clocks and the counters the widget lists the splits around the current one: the name, the gap to the best run of the same seed and split list, and the time. The gear menu sets how many rows show, from 0 to 20.

The gear menu picks which clock is large, hides the run code, opens the split editor, and holds **Give up this run**. Giving
up ends the run and starts a new one at zero on the same file, marked as started late.

## Splits

A split is a moment the run passes: a palace prize, an item, a story moment, an area reached, or a key you press. The split editor opens from the gear menu of the widget and from the Runs list on the profile's Home tab.

- The lists belong to the app, so every profile uses the same ones. The list picked in the editor is the one the next run uses.
- "All palaces" is the list the app starts with. "New list" starts from it, "Copy" starts from the list on screen, and "Back to default" puts its rows back.
- A row can be renamed, moved up or down, switched off or removed. A row that is switched off stays in the list and is left out of the run.
- A "By hand" row is taken with the **Take Split** shortcut. It has no key until you set one under Controls, Shortcuts & Functions. Each press takes the next open row.
- The Triforce room is always the last split. It cannot be moved, renamed, switched off or removed.
- A run keeps the list it started with. An edit applies to the next run.

## Runs of a profile

The Home tab of a profile lists its last twenty runs, newest first: the seed, the status, the date, both times and the run code. Each run has a button that shows its card and one that saves it as a run file.

## The run code and run files

A run has a code of twelve characters that stands for its setup and every event in it. A finished or given-up run shows **Save run file** under the widget. **Check a run**, beside the Runs list, opens a run file, says whether it was changed after the run and compares its code with one you type in. [Run files](../run-files.md) describes the file and how to work the code out again.

## The info card

A card sums up a run or a randomizer seed, so it can be shared.

- The run card shows both times, the seed and its code, the goal, the sittings, the deaths, the uses of save and quit, the resets, the saved and loaded states, the load penalty, Vanilla Safe, the app version, the ROM, the marks and the run code. **Show card** under the widget opens it for a finished or given-up run, and the eye button in the Runs list opens it for any run.
- The seed card shows the seed name, the goal, the world mode, the key and shop options, the number of other changed options, the app version, the ROM and the seed code. **Seed card**, beside the Runs list of a randomizer profile, opens it before a run. A run with a seed switches between both cards.
- **Copy picture** puts the card on the clipboard as a picture and **Copy text** as lines of text. **Splits** lists the split times of the run under the card.

The card never shows a player, slot or profile name. Two players with the same seed name and the same options see the same seed code.

## State counters on every profile

Saved and loaded states are counted on every profile, with the timer on or off. The profile's Home
tab shows both numbers.

## Marks

A run carries a mark for each thing that makes it differ from a plain run: states loaded, Turbo
used, cheats available, developer tools on, a save file that changed outside the run, a late start,
a copied file and a crash. A mark cannot be removed.

> The record and its rules are in `packages/run-record/`, the frame clock in
> `core/game-hooks/run_clock.c`, the session glue in `apps/desktop/src/game/run/`, the store in
> `apps/desktop/src/stores/run-store/`, the widget in `apps/desktop/src/views/TimerWidget/`, the split editor in
> `apps/desktop/src/views/SplitEditor/`, the split lists in `apps/desktop/src/storage/split-lists-store/`, the run file
> helpers in `apps/desktop/src/storage/run-files/` and the check in `packages/design/src/run/CheckRun/`.
