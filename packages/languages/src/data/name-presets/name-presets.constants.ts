/* @layer shared-game @kind constants */
import type { PackLanguage } from '../../names-pack/names-pack.type';

const PRESET_AUTHOR = 'Relic of the Past';
const PRESET_VERSION = '2.0.0';

const PRESET_ENGLISH: PackLanguage = { key: 'en', label: 'English', family: 'en' };
const PRESET_GERMAN: PackLanguage = { key: 'de', label: 'Deutsch', family: 'de' };
const PRESET_FRENCH: PackLanguage = { key: 'fr', label: 'Français', family: 'fr' };
const PRESET_JAPANESE: PackLanguage = { key: 'ja', label: '日本語', family: 'ja' };
const PRESET_SPANISH: PackLanguage = { key: 'es', label: 'Español' };
const PRESET_ITALIAN: PackLanguage = { key: 'it', label: 'Italiano' };

export {
  PRESET_AUTHOR, PRESET_ENGLISH, PRESET_FRENCH, PRESET_GERMAN, PRESET_ITALIAN, PRESET_JAPANESE, PRESET_SPANISH,
  PRESET_VERSION,
};
