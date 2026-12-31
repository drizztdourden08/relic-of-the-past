<!-- @layer packages @kind doc -->
# Packs inside a mod

Sprites, music, names, a HUD, a language or a character, without any code.

{{fields adds.content}}

The kinds and when the player sees them:

| Kind | Ending | How to make it | When it shows |
|---|---|---|---|
| `"names"` | `.rnames` | as a folder with `names.json`, see below | at the next start of the game |
| `"sprites"` | `.rspr` | colours as a folder with `sprites.json`, see below. Drawn sprites come from the Sprite Studio | at once |
| `"music"` | `.msul` | as a folder with `pack.json` and sound files, see below, or from the MSU Studio | at the next start of the game |
| `"hud"` | `.rhud` | from the HUD Layout Editor | when the player picks it |
| `"language"` | `.rlang` | from the Language Studio | at the next start of the game, when the player picks it |
| `"character"` | `.rsp` | from the Character Studio | when the player picks it |

A pack from the app: export it there, then `rotp-mod new my-mod --from character --pack hero.rsp`. Or copy the file into the folder of your mod and name it in `adds.content`.

Pictures, sounds and texts of the original game do not belong in a mod. Use what you made yourself or what its licence lets you hand on.

When two mods change the same sprite, name or colour, the lower one in the list wins, and the Mods Manager shows it.

## Inside a names pack

The folder `packs/names.rnames/` holds one file, `names.json`:

| Field | Meaning |
|---|---|
| `format` | always 1 |
| `id`, `title`, `author`, `version`, `description` | about the pack. `id` has small letters, digits and `-` |
| `languages` | list of `{ "key", "label", "family" }`. `key` is the language, `label` its name. `family` says whose grammar it follows: `"en"`, `"de"`, `"fr"` or `"ja"`, and it may be left out: then `key` decides |
| `declares` | `[]` |
| `values` | for each language key an object. Its keys are names of the game from `rotp-mod list names`. Each value is `{ "base": "..." }` |

`base` has 64 letters at most. `"grammar": { "gender": "m", "number": "sg" }` helps sentences in German and French: `m`, `f` or `n`, `sg` or `pl`. English looks only at the number. `grammar` may be left out or hold one of the two, and what is left out stays as it was for the usual name. So give it when the new word has another gender or number. A name for several things, such as boots, takes `"pl"`. Leave out every name you do not change. A name or a language that is not in the pack keeps the usual names.

## Inside a sprites pack

The folder `packs/sprites.rspr/` holds `sprites.json`:

| Field | Meaning |
|---|---|
| `format`, `formatVersion` | always `"rotp-sprites"` and 1 |
| `id`, `name`, `author`, `version`, `license`, `description` | about the pack |
| `replacements` | list of `{ "target", "cells", "palettes" }` |
| `roomPatches`, `previews` | `[]` |

`target` is a sprite from `rotp-mod list sprites`. For other colours alone, `cells` is `[]`, and `palettes` holds for each palette name of that sprite a list of exactly 15 colours. They stand for the colours 1 to 15 of the sprite in the order of the game, which is not from dark to light. A dark-to-light row like the one in the example works, but it mixes up skin, clothes and outline. The tool does not know the colours of the game: open the sprite in the Sprite Studio of the app to see which is which. Only this sprite changes, not others with the same palette. The player sees it while "Sprite packs" is on in the settings, and the app asks for that at the install.

## Inside a music pack

The folder `packs/music.msul/` holds `pack.json` and the sound files beside it. A file may be `.ogg`, `.opus`, `.mp3`, `.wav` or `.pcm`.

| Field | Meaning |
|---|---|
| `version` | always 1 |
| `meta` | `{ "name", "author", "description", "createdAt", "modifiedAt" }`. The two times are numbers, 0 is fine |
| `tracks` | list of `{ "trackNum", "layers" }`. `trackNum` is the number of the song |
| `layers[]` | `{ "id", "name", "files", "mode", "volume" }`. All layers of a track play together. `volume` goes from 0 to 1 |
| `mode` | `{ "kind": "loop", "order": "single" }` repeats the first file. `"sequential"` and `"random"` go through all files. `{ "kind": "once" }` plays one time |

The sounds: any rate, one or two channels, whatever a browser can play. `.wav` with 16 bit at 44100 Hz always works. An `.mp3` adds a short silence at each repeat, `.ogg` and `.wav` do not. A `.pcm` file is the MSU-1 form: the four letters `MSU1`, the first sample of the loop as four bytes with the low one first, then 16 bit samples for left and right at 44100 Hz.

`rotp-mod list songs` prints the numbers. The numbers above 34 are single places: when a pack has no track for one, the song of the original plays there. Songs that no track names stay as they are.
