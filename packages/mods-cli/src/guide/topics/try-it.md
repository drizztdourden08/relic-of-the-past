<!-- @layer packages @kind doc -->
# Try a mod in the app

From the packed file to the running game.

1. In the settings of the app, on the page Contributing, turn on Developer Mode, then Experimental Features. Vanilla Safe has to be off.
2. Choose a profile that plays no race.
3. Open Data, then the Mods Manager.
4. Drop the `.rmod` file on the page, or press "Install from a file". A double click on the file works too when the app was installed.
5. Read the question, which lists what the mod asks for, and press "Install". The mod is on for this profile.
6. Look at the entry of the mod. When it was stopped, the reason stands there.

**After a change**: raise `version`, pack, and drop the new file. The app keeps the data of the mod.

**Without packing**: put the folder of the mod into the `mods` folder of the app. The button "Open the folder" shows it. The name of the folder has to be the `id`. Press "Look again" after a change, and turn the mod off and on. A pack as a folder does not work this way, only packed.

**What to look at**

- `app.log` and faults of `app.js` and pages are lines in the log of the app, with the id of the mod in front.
- Rules cannot write to the log. Send the value with `tell('note', value)` and write it in `app.js`: `app.rules.on('note', (value) => app.log(JSON.stringify(value)))`.
- Save, load the save and look whether the mod goes on as before. What is lost was not in `memory`.
- Turn the mod off, play on, and turn it on again.
- Start the app with `--no-mods` when a mod gets in the way of the start.
