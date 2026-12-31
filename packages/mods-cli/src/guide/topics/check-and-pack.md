<!-- @layer packages @kind doc -->
# Check and pack

The commands of the tool, what they print and what they return.

```text
rotp-mod new <folder> [--from <kind>] [--id <id>] [--name "<name>"] [--author "<name>"] [--license <name>] [--pack <file>]
rotp-mod check <folder or .rmod> [--json]
rotp-mod pack <folder> [--out <file>]
rotp-mod guide [topic] [--all]
rotp-mod list <names | sprites | hud-values | hud-pictures>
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

An `error` means that the app would refuse the mod or stop it at its start. A `warning` is something that works, but hardly as you meant it. The check also runs the rules for {{trial-frames}} frames in an empty game, with every event you ask for once in each frame. So a rule that is wrong only in a certain room is not found.

With `--json` it prints one object: `{ "ok", "errors", "warnings", "findings": [{ "level", "file", "line", "problem", "wrong", "write" }] }`. `line` is missing when there is none.

**pack** checks first and writes nothing when there are errors. Then it writes `<id>-<version>.rmod` into the folder you are in, or the file of `--out`, and prints the size and the SHA-256. The same files always give the same bytes, on every computer.

**A new version**: raise `version` in `mod.json`, say in `changes` what is new, and pack again. Keep the `id`.

**For a release on GitHub or GitLab**: put `mod.json` at the top of the repository, give the release the tag `v<version>`, and attach the packed file with its name as it is.
