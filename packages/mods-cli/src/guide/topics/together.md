<!-- @layer packages @kind doc -->
# Vanilla Safe, seeds, online play and races

When a mod is off, and what it has to hold to so that every player sees the same.

| Situation | What happens to mods |
|---|---|
| Vanilla Safe is on | All mods are off. No page, no row, no rule. The game is the original one |
| Experimental Features are off | All mods are off |
| The profile plays a race | All mods are off in this version |
| The app did not start well with a new mod | All mods are off, and the player is asked |
| A game with a seed | Rules run. What the seed put into a chest or on a shelf always wins over a rule. For the two sellers without a shelf the rule gets the price of the seed as its `value` and has the last word |
| A game with a seed, and rooms | New rooms stay, but their `door` rests: that door leads where the game has it. Only `game.enter` leads into them. Rooms with `changes` rest |
| A game with a seed, and tables | Tables rest |
| Playing online with others | Rules run in the game of the player who has the mod. The others do not get them |

A mod cannot find out why it is off, because nothing of it runs then. So never let a save depend on a mod: what a rule gave or wrote stays in the save, and the save has to be playable without the mod. A player who saved in a new room of a mod that is off now goes back to the place where the game starts him.

## The same on every computer

The game can be played again from its buttons, for example to prove a run. The rules are played again with it and have to come to the same result. The box takes care of most of it: there is no clock, and `Math.sin` and the like are the same everywhere. What is left to you:

- Take chance only from `random()`. The number of the frame since the save began decides it, so the same buttons give the same numbers on every computer, and a loaded save goes on with the same row. Two calls in one frame give two different numbers.
- Never write your own random numbers with a start value from outside.
- Keep in `memory` what later frames need. A plain variable is gone after a load, and the result would differ from a run without the load.
- Do not count on `tell`: it goes out to `app.js`, and nothing comes back.

`app.js` and pages may use clocks and `Math.random` as they like, because they never touch the game.
