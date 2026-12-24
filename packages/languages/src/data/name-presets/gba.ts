/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { GBA_ITALIAN } from './gba-italian';
import { GBA_SPANISH } from './gba-spanish';
import {
  PRESET_AUTHOR, PRESET_ENGLISH, PRESET_ITALIAN, PRESET_JAPANESE, PRESET_SPANISH, PRESET_VERSION,
} from './name-presets.constants';

const GBA_NAMES: NamePack = {
  format: 1,
  id: 'builtin-gba-names',
  title: 'GBA names',
  author: PRESET_AUTHOR,
  version: PRESET_VERSION,
  description: 'The names of the Game Boy Advance version. Spanish and Italian come from its item menu, '
    + 'for a Spanish or Italian language of your own. English and Japanese hold only the names that version changed, '
    + 'taken from two pages that compare it with the SNES game. Names only, no dialogue.',
  source: 'Item menu of the Game Boy Advance version (English, Spanish, Italian). '
    + 'https://gamertagmythras.com/blog/zelda-a-link-to-the-past/alttp-snes-vs-gba-differences (English). '
    + 'https://legendsoflocalization.com/articles/zelda-somaria-cane/ (Japanese).',
  languages: [PRESET_ENGLISH, PRESET_SPANISH, PRESET_ITALIAN, PRESET_JAPANESE],
  declares: [],
  values: {
    en: {
      'pegasus-boots': { base: 'Pegasus Boots', grammar: { number: 'pl' } },
      'good-bee': { base: 'Golden Bee' },
      fairy: { base: 'Fairy' },
    },
    es: GBA_SPANISH,
    it: GBA_ITALIAN,
    ja: { 'cane-of-somaria': { base: 'ソマソアのつえ' } },
  },
};

export { GBA_NAMES };
