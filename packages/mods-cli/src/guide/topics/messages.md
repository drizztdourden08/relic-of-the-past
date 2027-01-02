<!-- @layer packages @kind doc -->
# Common faults and their messages

What `rotp-mod check` says, and what to write in its place.

The words in quotes are examples.

{{messages}}

Faults that no check finds:

| What you see | What it is |
|---|---|
| A counter begins again after a load | It stood in a plain variable. Keep it in `memory` |
| `game.give`, `game.say` or `game.enter` does nothing | The player was not free. Wait for `game.free` in the event `frame`, or ask in an event whose wishes wait, see "Rules in the game" |
| The same gift comes again and again | The rule asks in every frame. Note in `memory` that it is done |
| The page stays empty | `app.js` sent nothing yet, or the page waits for another page name. Both sides need the `id` from `mod.json` |
| The page shows nothing after a message | `page.on` was called after an `await` that never came back. Call it first |
| A setting shows its key | `texts/en.json` lacks it, or `texts` in `mod.json` does not name the language |
| The room number is wrong outdoors | `game.room` keeps the last room. Ask `game.indoors` first |
| `app.net.fetch` is refused | The host is missing in `hosts`, the player did not allow it, or the app runs on a phone or in the browser |
| A HUD piece does not change | The name in `app.hud.set` has to stand in `adds.values`, with the same type |
