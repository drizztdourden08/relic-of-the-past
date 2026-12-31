/* @layer packages @kind constants */
const HELP = `rotp-mod {version}: makes mods for Relic of the Past

rotp-mod new <folder> [--from <kind>]   write a working mod into a new folder
    --id <id>            the id, else it comes from the name of the folder
    --name "<name>"      the name the player reads
    --author "<name>"    the public name of the author
    --license <name>     the licence
    --pack <file>        the pack inside the mod, for the kinds that hold one
    kinds: {kinds}
rotp-mod check <folder or .rmod>        find faults, with file and line
    --json               the same as JSON
rotp-mod pack <folder> [--out <file>]   check, then write the .rmod file
rotp-mod guide [topic]                  the topics, or one of them
    --all                the whole guide as one text
rotp-mod list <list>                    names you can use: names, sprites, songs, icons, hud-values, hud-pictures
rotp-mod --help, rotp-mod --version

Exit codes: 0 good, 1 faults found, 2 the command was written wrongly.`;

export { HELP };
