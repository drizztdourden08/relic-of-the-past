/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { PRESET_AUTHOR, PRESET_ENGLISH, PRESET_VERSION } from './name-presets.constants';

const REDUX_NAMES: NamePack = {
  format: 1,
  id: 'builtin-redux-names',
  title: 'Redux names',
  author: PRESET_AUTHOR,
  version: PRESET_VERSION,
  description: 'The names of the Redux patch, taken from its readme, its item menu and its script. '
    + 'The Lantern, the Tome of Mudora and the three potions change in the item menu only, as in the patch. '
    + 'Names only, no dialogue.',
  source: 'https://github.com/ShadowOne333/A-Link-to-the-Past-Redux : README.md, code/text/items.asm, '
    + 'code/text/scripts/Redux_Script_Finished.txt',
  languages: [PRESET_ENGLISH],
  declares: [],
  values: {
    en: {
      flute: { base: 'Ocarina', grammar: { elides: true } },
      'good-bee': { base: 'Golden Bee' },
      fairy: { base: 'Fairy' },
      'pegasus-boots': { base: 'Pegasus Boots', grammar: { number: 'pl' } },
      'wise-men': { base: 'Sages', grammar: { number: 'pl' } },
      'blue-pendant': { base: 'Pendant of Wisdom' },
      'red-pendant': { base: 'Pendant of Power' },
      lamp: { forms: { menu: 'LANTERN' } },
      'book-of-mudora': { forms: { menu: 'TOME OF MUDORA' } },
      'red-potion': { forms: { menu: 'RED POTION' } },
      'green-potion': { forms: { menu: 'GREEN POTION' } },
      'blue-potion': { forms: { menu: 'BLUE POTION' } },
    },
  },
};

export { REDUX_NAMES };
