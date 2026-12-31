/* @layer packages @kind constants */
import { MOD_LANGUAGES } from '@rotp/mods/reference';
import type { Sayers } from './said.type';

const TEXT_SAYERS: Sayers<'text-missing' | 'text-unknown' | 'text-not-string' | 'text-language' | 'text-not-listed'> = {
  'text-missing': ({ detail, language }) => ({ wrong: `The text "${detail}" is missing for "${language}". English is shown there.`, write: `"${detail}": "..."` }),
  'text-unknown': ({ detail }) => ({ wrong: `texts/en.json has no text "${detail}", so the player reads the key itself.`, write: `"${detail}": "..." into texts/en.json, and "en" into "texts" of mod.json.` }),
  'text-not-string': ({ detail }) => ({ wrong: detail === '' ? 'A file of texts is one object of names and texts.' : `"${detail}" is not a text.`, write: '{ "key": "words" }. No lists and no objects inside.' }),
  'text-language': ({ detail }) => ({ wrong: `The app has no language "${detail}".`, write: `one of ${[...MOD_LANGUAGES].join(', ')}` }),
  'text-not-listed': ({ detail }) => ({ wrong: `mod.json does not name "${detail}", so the file is never read.`, write: `"${detail}" into "texts" of mod.json.` }),
};

export { TEXT_SAYERS };
