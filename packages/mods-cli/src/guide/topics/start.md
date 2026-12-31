<!-- @layer packages @kind doc -->
# Start here

What a mod is, and the way from an empty folder to a mod that runs.

A mod is one file with the ending `.rmod`. It is a zip archive with a description, `mod.json`, and the files the description names. The app installs it, turns it on for each profile, and takes it out again without a trace.

You write a mod as a plain folder of text files. There is no build step: the scripts are JavaScript that runs as it is written. The tool `rotp-mod` is one file and needs only Node 22 or newer. Run it as `node rotp-mod.mjs <command>`. This guide writes `rotp-mod` for short.

1. `rotp-mod new my-mod --from rule --name "My mod" --author "Somebody"` writes a working mod into the new folder `my-mod`.
2. Change the files.
3. `rotp-mod check my-mod` names every fault with its file and line, and says what to write.
4. `rotp-mod pack my-mod` checks again and writes `my-mod-1.0.0.rmod`.
5. In the app, open the Mods Manager and drop the file on it. See the topic "Try a mod in the app".

{{kinds}}

One mod may do all of it at once. Begin with the kind that is nearest, then add the fields of the others to `mod.json`.

A mod has up to three places for code, and each one is alone in a closed box:

| Code | Field | Runs | Sees |
|---|---|---|---|
| `app.js` | `app` | in the background while the mod is on | the object `app`: settings, storage, notices, web, HUD values |
| the script of a page | `adds.pages[].script` | while that page is open | a web page of its own and the object `page` |
| `rules.js` | `rules` | inside the game, up to 60 times a second | the memory of the game and the calls of the rules |

They talk through messages:

| From | To | Send | Receive |
|---|---|---|---|
| `rules.js` | `app.js` | `tell(name, value)` | `app.rules.on(name, run)` |
| `app.js` | a page | `app.pages.send(page, value)` | `page.on(run)` |
| a page | `app.js` | `page.send(value)` | `app.pages.on(page, run)` |
| the player | `rules.js` and `app.js` | a row of `adds.settings` | `settings.<key>` in rules, `app.settings` in `app.js` |

Nothing goes from `app.js` or a page into the rules, except a setting the player changes.
