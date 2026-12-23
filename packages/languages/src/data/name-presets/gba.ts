/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { PRESET_AUTHOR, PRESET_LANGUAGES, PRESET_VERSION } from './name-presets.constants';

const GBA_NAMES: NamePack = {
  format: 1,
  id: 'builtin-gba-names',
  title: 'GBA names',
  author: PRESET_AUTHOR,
  version: PRESET_VERSION,
  description: 'The names the Game Boy Advance release changed. Names only, no dialogue.',
  languages: PRESET_LANGUAGES,
  declares: [],
  values: {
    en: {
      'good-bee': { base: 'Golden Bee' },
      fairy: { base: 'Fairy' },
      'wise-men': { base: 'Sages', grammar: { number: 'pl' } },
    },
  },
};

export { GBA_NAMES };
