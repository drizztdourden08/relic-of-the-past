<!-- @layer packages @kind doc -->
# What is not possible

So that nobody searches for it.

In this version a mod cannot:

- run without a box. The level `"full"` is planned.
- change the pages of the app itself, or draw over the picture of the game other than with a HUD piece.
- bring its own items, its own sprite types with a picture, or a new map outdoors.
- put a new door outdoors, a door between two rooms of its own, or a new kind of floor or wall into a room.
- ask a question with a choice in the text box, or put a number or a name into a line.
- draw with a rule. A rule changes memory and values. The game draws.
- send something from `app.js` or a page into the rules, except through a setting the player changes.
- change a setting of its own from code. `app.settings` reads only.
- read the settings of the app, the profile, the save files or other mods.
- read its own files at run time. Write data into the script.
- play sound from a rule. A page can play sound while it is open.
- use a keyboard shortcut or a button of the pad for a command.
- run in a race or under Vanilla Safe.
- open a web page, or go online from a page or a rule.
- import a script or a package at run time.

A call that does not stand in this guide does not exist. The check finds a wrong name in most places, see "Check and pack".
