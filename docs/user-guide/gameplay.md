<!-- @layer docs @kind doc -->
<!-- @wiki-title: Gameplay Settings -->
# Gameplay Settings

The **Gameplay** tab gathers the original PC-port toggles alongside this app's own additions. Everything here is saved per profile, so different profiles can play very differently.

## Auto-Save

- **Enable Auto-Save:** a toggle (default off). When on, the game periodically snapshots a save state while you play.
- **Auto-Save Interval:** a slider from 60 to 1800 seconds (default 300, available when auto-save is on). It sets how often a snapshot is taken.
- **Max Auto-Save Entries:** a slider from 1 to 20 (default 5, available when auto-save is on). It sets how many auto-saves to keep, and the oldest are pruned once the limit is reached.
- **Save on Quit:** a toggle (default on). When on, the game snapshots a save state when you stop playing or close the app.

## Quick Save States

- **Enhanced Save Slot Shortcut:** a toggle (default on). When on, the save shortcut opens the slot menu instead of saving or loading right away.
- **Hold to Save Duration:** a slider from 1 to 5 seconds in 0.5 steps (default 2, available when the enhanced shortcut is on). It sets how long you hold the key to save.

## Turbo

- **Turbo:** a toggle (default off). When on, holding the Turbo shortcut runs the game faster than normal. Bind the shortcut under [Input & Controllers](input-controllers.md). Music keeps its own tempo; everything else moves at the chosen speed.
- **Turbo Speed:** a slider from 1.25x to 10x (default 2x, available when Turbo is on). It sets how much faster the game runs while the shortcut is held.

## Items

- **Advanced Item Selection:** a toggle (default off). When on, you cycle through equipped items with the L and R shoulder buttons.
- **Limit to First 4 Items:** a toggle (default off, available when advanced selection is on). When on, cycling is restricted to the first four item slots.

## Tracker

These two settings are also in the header and the menu of the tracker. They apply to a seed; the original game keeps its full list.

- **Hide Undiscovered Items:** a toggle (default off). When on, the tracker shows an item once the game has told you about it: you found it, saw it lying in the open or on a shelf, or heard of it from a hint, a fortune teller, a person, a compass or the Archipelago room. When off, it shows what lies in every check.
- **What Stays Visible:** how much the tracker tells while it hides (default What was revealed). Only the kind names found items and marks the rest as important, useful or something else. Only the places lists the checks without items. Only how many shows a count for each area.

A seed can set the most the tracker may tell, with the option What the Tracker tells. The switch is then locked, and the spoiler log stays closed until you reach the goal. You can still choose to see less.

## Movement

- **Turn While Dashing:** a toggle (default off). When on, you can change direction during a Pegasus Boots dash.
- **Mirror to Dark World:** a toggle (default off). When on, the Magic Mirror can warp you from the Light World to the Dark World.
- **Cancel Bird Travel:** a toggle (default off). When on, you can press X to cancel a duck flight that is in progress.

## Fluid world

**Fluid world** is a toggle, off by default. With it on, Link walks, enters, climbs and flies without a stop. Enemies and items come back by the same rules as before. Each part below has its own switch, on by default, and works without the others.

| Part | What it does |
|---|---|
| Land without borders | The next area is there as you walk into it |
| Doors open into the inside | The room opens around Link as he walks in, and the outside goes dark |
| Rooms seen through doors | An open door shows the room behind it |
| Stairs and holes between floors | One floor fades into the other, and a hole shows the floor below |
| The bird flies over the land | The bird carries Link to the place you choose. Death Mountain loads as before |
| Own ways for special places | Whirlpools, mist, mirror and warp tiles change the place around Link |

Switched while playing, a part counts from the next change of place on. Vanilla Safe and races always keep the original.

## Combat

- **Collect Items with Sword:** a toggle (default off). When on, a sword slash picks up hearts, rupees, and items.
- **Break Pots with Sword:** a toggle (default off). When on, level 2 and higher swords break pots with a slash.
- **More Active Bombs:** a toggle (default off). When on, you can have up to 4 active bombs at once instead of 2.

## Dialog

These settings change how message text plays, and they apply with the original HUD and the enhanced one alike.

### Pacing

- **Text Speed:** a slider from half the game's own pacing up to Instant, in steps of 0.5x, 0.75x, Original, 1.5x, 2x, 2.5x, 3x and 4x (default Original). It sets how fast text, pauses and scrolling play out. The two stops below Original only slow lines that type letter by letter.
- **Hold A to Accelerate:** a toggle (default on) with its own speed slider from 1.5x to 4x (default 2x). While A is held, dialog plays at that speed.
- **B Completes the Box:** a toggle (default on). When on, one press of B writes the rest of the current box, and the next press advances it.
- **Type Letter by Letter:** a toggle (default on). The game shows most lines all at once; when on, those lines type out one letter at a time, at the rate Text Speed sets. A press of B still writes the box at once.

### Skipping

- **Auto-Skip Dialog:** a toggle (default off). When on, text appears at once and message boxes dismiss themselves, item-get text included. Yes/no and shop prompts still wait for your answer.
- **Disable Telepathic Messages:** a toggle (default off). When on, Zelda's telepathic messages during the rain walk to the castle are suppressed.

## Quality of Life

- **Disable Low Heart Beep:** a toggle (default off). When on, the low-health warning beep is silenced.
- **Skip Intro on Keypress:** a toggle (default off). When on, pressing any key skips the intro and title sequence.
- **Indicate Max Resources:** a toggle (default off). When on, rupees, bombs, and arrows turn yellow once they reach their maximum.
- **Larger Wallet:** a toggle (default off). When on, the rupee cap rises from 999 to 9999.

## Bug Fixes

- **Miscellaneous Minor Fixes:** a toggle (default off). When on, it applies small corrections to original glitches in follower behavior, music transitions, death counting, and tile rendering.
- **Gameplay-altering bug fixes:** a toggle (default off). When on, it applies fixes that visibly change play, including enemy patterns, chest drops, and boss mechanics.
