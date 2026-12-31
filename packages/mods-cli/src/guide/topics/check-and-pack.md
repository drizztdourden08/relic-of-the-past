<!-- @layer packages @kind doc -->
# Check and pack

The commands of the tool, what they print and what they return.

```text
rotp-mod new <folder> [--from <kind>] [--id <id>] [--name "<name>"] [--author "<name>"] [--license <name>] [--pack <file>]
rotp-mod check <folder or .rmod> [--json]
rotp-mod pack <folder> [--out <file>]
rotp-mod guide [topic] [--all]
rotp-mod list <names | sprites | enemies | songs | rooms | objects | doors | icons | hud-values | hud-pictures> [word]
rotp-mod draw <drawing.txt> --out <picture.png> [--scale <1 to 32>]
rotp-mod --help
rotp-mod --version
```

The tool never asks anything, never goes online and never writes over a file of a new mod. It returns 0 when all is good, 1 when it found errors, and 2 when the command was written wrongly.

**new** writes a working mod. Without `--id` the id comes from the name of the folder. It refuses a folder that has files. The kinds stand in the topic "Start here".

**check** prints every finding with its place, what is wrong and what to write:

```text
error mod.json:12
  adds.pages.0.as cannot be "tab".
  Write: one of "page", "window"
warning rules.js:7
  The trial of "frame" stopped the mod: TypeError: not a function
  Write: a rule that cannot fail here. The app stops the whole mod at the first failure.
1 error, 1 warning.
```

An `error` means that the app would refuse the mod or stop it at its start. A `warning` is something that works, but hardly as you meant it.

The check also tries the rules, without a real game. For {{trial-frames}} frames it calls every event you ask for once in each frame, with one usual value. The frames are divided into six places: indoors with full health of three hearts, indoors with half a heart, outdoors with full health, a text box, and your first new room without and with a text box. It does so with the first values of your settings, and again with other values of each setting. The rest of the memory is empty, so there is no sprite in play. A branch that needs something else, such as a certain room, some enemies in the room, or half a heart outdoors, is not run. A silent check does not prove such a branch. It warns when a person or a chest of a new room stands outside of the floor, but it does not see the furniture on it, and it does not know whether a door is a good choice.

It finds these wrong names when they are written out in quotes or after a dot: a setting, a value of the HUD, a page, a message between `rules.js` and `app.js`, a key of the texts, a line, a new room, and a call of `app`, `page`, `game` or `ram` that does not exist. A name that your code puts together, or a call through a variable with another name, is not found.

With `--json` it prints one object: `{ "ok", "errors", "warnings", "findings": [{ "level", "file", "line", "problem", "wrong", "write" }] }`. `line` is missing when there is none.

**list** prints names and numbers. With a word it prints only the lines that hold it: `rotp-mod list doors "area 0x18"`. With a number that begins a line it prints this one: `rotp-mod list doors 93`.

**draw** turns a drawing made of letters into a PNG, see "People of your own".

**pack** checks first and writes nothing when there are errors. Then it writes `<id>-<version>.rmod` into the folder you are in, or the file of `--out`, and prints the size and the SHA-256. The same files always give the same bytes, on every computer.

**A new version**: raise `version` in `mod.json`, say in `changes` what is new, and pack again. Keep the `id`.

**For a release on GitHub or GitLab**: put `mod.json` at the top of the repository, give the release the tag `v<version>`, and attach the packed file with its name as it is.
