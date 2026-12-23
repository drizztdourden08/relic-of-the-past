/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { PRESET_AUTHOR, PRESET_ENGLISH, PRESET_FRENCH, PRESET_GERMAN, PRESET_VERSION } from './name-presets.constants';

const REDUX_NAMES: NamePack = {
  format: 1,
  id: 'builtin-redux-names',
  title: 'Redux names',
  author: PRESET_AUTHOR,
  version: PRESET_VERSION,
  description: 'The item and term names the Redux patch uses. Names only, no dialogue.',
  source: 'Readme of ShadowOne333/A-Link-to-the-Past-Redux',
  languages: [PRESET_ENGLISH, PRESET_GERMAN, PRESET_FRENCH],
  declares: [],
  values: {
    en: {
      flute: { base: 'Ocarina', grammar: { elides: true } },
      'good-bee': { base: 'Golden Bee' },
      fairy: { base: 'Fairy' },
      'pegasus-boots': { base: 'Pegasus Boots', grammar: { number: 'pl' } },
      'wise-men': { base: 'Sages', grammar: { number: 'pl' } },
      'red-potion': { base: 'Potion of Life', forms: { menu: 'LIFE POTION' } },
      'green-potion': { base: 'Potion of Magic', forms: { menu: 'MAGIC POTION' } },
      'blue-potion': { base: 'Potion of Life and Magic', forms: { menu: 'CURE-ALL POTION' } },
      'blue-pendant': { base: 'Pendant of Wisdom' },
      'red-pendant': { base: 'Pendant of Power' },
    },
    de: {
      flute: { base: 'Okarina', grammar: { gender: 'f' } },
      'pegasus-boots': { base: 'Pegasus-Stiefel', grammar: { number: 'pl' } },
      'blue-pendant': { base: 'Amulett der Weisheit', grammar: { gender: 'n' } },
      'red-pendant': { base: 'Amulett der Stärke', grammar: { gender: 'n' } },
    },
    fr: {
      flute: { base: 'Ocarina', grammar: { gender: 'm', elides: true } },
      'blue-pendant': { base: 'Pendentif de Sagesse', grammar: { gender: 'm' } },
      'red-pendant': { base: 'Pendentif du Pouvoir', grammar: { gender: 'm' } },
    },
  },
};

export { REDUX_NAMES };
