<!-- @layer packages @kind doc -->
# The files of a mod

The folder, what goes into the packed file, and which names are allowed.

Only `mod.json` has a fixed place, at the top of the folder. Texts have fixed names. All other names are yours, and `mod.json` holds their paths.

```text
my-mod/
  mod.json              the description, always needed
  app.js                field "app"
  rules.js              field "rules"
  notes.js              the script of a page, field "adds.pages[].script"
  hud/time.json         a HUD piece, field "adds.hud[].file"
  packs/names.rnames    a pack, field "adds.content[].file"
  lines/en.json         words for the text box of the game, one file for each language in "lines"
  rooms/shop.json       a room, one file for each name in "rooms"
  people/host.json      a person or an enemy, two files for each name in "people"
  people/host.png
  items/charm.json      an item, two files for each name in "items"
  items/charm.png
  tables/prices.json    a table, one file for each name in "tables"
  picture.png           field "picture"
  texts/en.json         the texts, one file for each language in "texts"
  texts/de.json
  LICENSE               without an ending, if you like
  README.md             for people who open the archive

  GUIDE.md              this guide, not packed
  types/rotp-mod.d.ts   types for your editor, not packed
  jsconfig.json         settings for your editor, not packed
  .gitignore            not packed
```

- A path always uses `/`, begins at the folder of the mod and has no `./` in front.
- A name holds letters from A to Z, digits, `_`, `-` and `.`. No spaces.
- Large and small letters count. Two names that differ only in that are refused.
- Allowed endings: {{list endings}}. `LICENSE` and `README` may have none.
- Left out when packing: names that begin with `.`, files with the ending `.rmod`, and at the top of the folder {{list left-out}}.
- Keep your own tools and notes in a folder that begins with a dot, such as `.tools/`, or outside of the mod. Else they are packed or refused.
- All text files are UTF-8.
- A script cannot import another file. Write each script as one file, or join your files with a tool of your own first. TypeScript has to be turned into JavaScript first.

**A pack as a folder.** A folder whose name has the ending of a pack, such as `packs/names.rnames/`, becomes one file of that name when the mod is packed. So you can keep the inside of a pack as readable text. `mod.json` names it as if it were the file: `"packs/names.rnames"`.
