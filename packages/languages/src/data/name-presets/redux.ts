/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { PRESET_AUTHOR, PRESET_LANGUAGES, PRESET_VERSION } from './name-presets.constants';

const REDUX_NAMES: NamePack = {
  format: 1,
  id: 'builtin-redux-names',
  title: 'Redux names',
  author: PRESET_AUTHOR,
  version: PRESET_VERSION,
  description: 'The item and term names the Redux patch uses. Names only, no dialogue.',
  source: 'Readme of ShadowOne333/A-Link-to-the-Past-Redux',
  languages: PRESET_LANGUAGES,
  declares: [],
  values: {
    en: {
      flute: { base: 'Ocarina', grammar: { elides: true } },
      'good-bee': { base: 'Golden Bee' },
      fairy: { base: 'Fairy' },
      'pegasus-boots': { base: 'Pegasus Boots', grammar: { number: 'pl' } },
      'wise-men': { base: 'Sages', grammar: { number: 'pl' } },
    },
  },
};

export { REDUX_NAMES };
