/* @layer shared-game @kind constants */
import type { PackLanguage } from '../../names-pack/names-pack.type';

const PRESET_AUTHOR = 'Relic of the Past';
const PRESET_VERSION = '1.0.0';

const PRESET_ENGLISH: PackLanguage = { key: 'en', label: 'English', family: 'en' };
const PRESET_GERMAN: PackLanguage = { key: 'de', label: 'Deutsch', family: 'de' };
const PRESET_FRENCH: PackLanguage = { key: 'fr', label: 'Français', family: 'fr' };

export { PRESET_AUTHOR, PRESET_ENGLISH, PRESET_FRENCH, PRESET_GERMAN, PRESET_VERSION };
