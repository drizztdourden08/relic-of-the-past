/* @layer packages @kind constants */
import type { FieldEntry } from './field-row.type';
import { KEY_WORDS, SCRIPT_WORDS, VERSION_WORDS } from './words.constants';

const TOP_FIELDS: Readonly<Record<string, FieldEntry>> = {
  format: { about: 'Says that this file describes a mod.' },
  formatVersion: { about: 'The version of this file format.' },
  id: { about: 'The one name of the mod for the app. It never changes between versions, and two installed mods never share it.', allowed: '3 to 40 small letters, digits and `-`, a letter first. Example: `"kind-winter"`' },
  name: { about: 'The name the player reads.', allowed: 'any words' },
  author: { about: 'The public name of the author. No address.', allowed: 'any words' },
  version: { about: 'The version of the mod. Raise it for every file you hand out.', allowed: VERSION_WORDS },
  license: { about: 'The licence of the mod.', allowed: 'the short name of a licence. Example: `"MIT"` or `"CC0-1.0"`' },
  description: { about: 'What the mod does, shown in the question before the install.', allowed: 'any words, also an empty text' },
  picture: { about: 'A picture of the mod for lists and pages.', allowed: 'the path of a `.png`, `.jpg` or `.webp` file from the folder of the mod. Example: `"picture.png"`' },
  changes: { about: 'What is new in this version.', allowed: 'any words' },
  level: { about: 'How much the mod may do. `"content"` has no code at all. `"boxed"` runs code in a closed box.' },
  api: { about: 'The version of the calls in this guide.' },
  adds: { about: 'Everything the mod adds as plain data. Write `{}` when it adds nothing.' },
  app: { about: 'The script that runs beside the app, in the background. It exports `start`. Level `"boxed"` only.', allowed: SCRIPT_WORDS },
  rules: { about: 'The script that runs inside the game. It calls `defineRules`. Level `"boxed"` only, and `access` needs an entry `"game.rules"`.', allowed: SCRIPT_WORDS },
  access: { about: 'What the mod asks the player for. Level `"boxed"` only.' },
  'access[].kind': { about: '`"game.rules"`: change the game while it runs. `"net"`: go online to named hosts. `"net.any"`: go online to any public host, which the player has to allow with a tick of its own.' },
  'access[].hooks': { about: 'The events your `rules.js` answers. An event that is missing here is never called.' },
  'access[].hosts': { about: 'The hosts `app.net.fetch` may reach.', allowed: 'a host name without `https://` and without a path. `*.` in front stands for all names below it. Example: `"api.example.com"` or `"*.example.com"`' },
  'access[].why': { about: 'One sentence for the player that says why the mod goes online.', allowed: 'any words' },
  needs: { about: 'Other mods that have to be installed and on. They start before this one.' },
  'needs[].id': { about: 'The `id` of the other mod.', allowed: '3 to 40 small letters, digits and `-`, a letter first' },
  'needs[].version': { about: 'The oldest version that is good enough.', allowed: VERSION_WORDS },
  texts: { about: 'The languages of the files `texts/<language>.json`. Always list `"en"` when there are any, because English stands in for a missing text.', allowed: 'two small letters. Example: `"en"`' },
  lines: { about: 'The languages of the files `lines/<language>.json`: words of your own for the text box of the game. `rules`, `people` or `items` is needed, and `"en"` has to be in the list.', allowed: 'two small letters. Example: `"en"`' },
  rooms: { about: 'The names of the files `rooms/<name>.json`: new rooms, and rooms of the game you change.', allowed: KEY_WORDS },
  people: { about: 'The names of people and enemies with a picture of their own. Each has two files, `people/<name>.json` and `people/<name>.png`.', allowed: KEY_WORDS },
  items: { about: 'The names of items with a picture of their own. Each has two files, `items/<name>.json` and `items/<name>.png`.', allowed: KEY_WORDS },
  tables: { about: 'The names of the files `tables/<name>.json`: enemies, prices and drops of the game, changed without code.' },
  'adds.values': { about: 'Values of your own that a HUD piece shows, each with its first value. `app.hud.set` changes them. The type of the first value stays.', allowed: 'names of small letters, digits and `_`, a letter first, 31 at most. A name the HUD has already is refused. Example: `{ "my_count": 0 }`' },
  'adds.settings[].key': { about: 'The name under which your code reads the setting.', allowed: KEY_WORDS },
};

export { TOP_FIELDS };
