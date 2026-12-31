/* @layer packages @kind constants */
import { MOD_API_VERSION, MOD_FORMAT_VERSION, MOD_SETTINGS_PAGES } from '@rotp/mods/reference';
import { allowedAt } from './allowed-at';
import { namesBeside } from './names-beside';
import { ruleFieldSaid } from './rule-field-said';
import type { Sayers } from './said.type';

const MANIFEST_SAYERS: Sayers<
  'no-manifest' | 'newer' | 'full-access' | 'bad-field' | 'wrong-folder' | 'missing-field' | 'unknown-field' | 'bad-value' | 'unknown-page' | 'too-dark'
> = {
  'no-manifest': () => ({ wrong: 'mod.json is missing.', write: 'a file mod.json at the top of the mod. "rotp-mod new" makes one.' }),
  newer: ({ detail }) => ({ wrong: `It asks for version ${detail}, and this tool knows api "${MOD_API_VERSION}" and formatVersion ${MOD_FORMAT_VERSION}.`, write: `"api": "${MOD_API_VERSION}" and "formatVersion": ${MOD_FORMAT_VERSION}, or take a newer rotp-mod.` }),
  'full-access': () => ({ wrong: 'The level "full" does not exist in this version.', write: '"level": "boxed" or "level": "content".' }),
  'bad-field': ruleFieldSaid,
  'wrong-folder': ({ detail }) => ({ wrong: `The folder and the id differ. The id is "${detail}".`, write: `a folder with the name ${detail}. This counts only for a folder inside the mods folder of the app.` }),
  'missing-field': ({ field }) => ({ wrong: `${field} is missing.`, write: `"${field.split('.').pop() ?? ''}": ${allowedAt(field)}` }),
  'unknown-field': ({ field }) => ({ wrong: `There is no field ${field}.`, write: `one of these names, or take the line out: ${namesBeside(field)}` }),
  'bad-value': ({ field, detail }) => ({ wrong: `${field} cannot be ${detail}.`, write: allowedAt(field) }),
  'unknown-page': ({ detail }) => ({ wrong: `There is no settings page "${detail}".`, write: `one of ${[...MOD_SETTINGS_PAGES].join(', ')}` }),
  'too-dark': ({ detail }) => ({ wrong: `The colour ${detail} is too dark to read on.`, write: 'a brighter colour.' }),
};

export { MANIFEST_SAYERS };
