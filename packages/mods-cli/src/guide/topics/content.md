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

`target` is a sprite from `rotp-mod list sprites`. For other colours alone, `cells` is `[]`, and `palettes` holds for each palette name of that sprite a list of exactly 15 colours. They stand for the colours 1 to 15 of the sprite, and each one has a job of its own, see below. Only this sprite changes, not others with the same palette. The player sees it while "Sprite packs" is on in the settings, and the app asks for that at the install.

What the 15 colours are for:

| Colours | Job |
|---|---|
| 1 and 9 | the brightest: eyes, metal, white hair, light spots |
| 2 and 10 | a small part: shoes, a belt, a trim |
| 3 and 11 | dark side of the skin, also leather and hair. In the row 9 to 15 the dark side of the main part |
| 4 and 12 | light side of the skin. In the row 9 to 15 the light side of the main part |
| 5 and 13 | the outline, nearly black |
| 6 and 14 | light side of the clothes or the armour |
| 7 and 15 | dark side of the clothes or the armour |
| 8 | nothing |

A sprite uses one half: 1 to 7, or 9 to 15. `rotp-mod list sprites` says which half beside each palette, and very few use both. The other colours have to stand in the list all the same, so repeat the half you use. So a red soldier is: white, a gold for the shoes, a dark and a light skin, nearly black, a light red, a dark red. Keep 5 or 13 nearly black, else the picture falls apart. This is measured on the people and the enemies. A thing such as a chain or a flame uses the same order from bright to dark in fewer steps.

## Colours of the character you play

A character pack comes from the Character Studio, and there the 15 colours are for:

| Colour | Job |
|---|---|
| 1 | the white of the eyes, and the spray when he swims |
| 2 | the hem of the tunic |
| 3, 4 | skin, dark and light |
| 5 | the outline and the pupils |
| 6 | the brim of the cap |
| 7 | the shoes, and the open mouth |
| 8 | the hair |
| 9, 10 | the tunic, dark and light |
| 11, 12 | the cap, dark and light |
| 13 | the hands. Gloves change it |
| 14 | the sleeves |
| 15 | the shade of the spray when he swims, nothing else |

Each mail has its own list of 15. The mail changes the colours 9 to 12 and 14. The sword, the shield and the shadow are not in the list: the game draws them with other palettes.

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
