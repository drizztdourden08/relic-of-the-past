/* @layer shared-game @kind constants */
import type { PackLanguage } from '../../names-pack/names-pack.type';

const PRESET_AUTHOR = 'Relic of the Past';
const PRESET_VERSION = '1.0.0';

const PRESET_LANGUAGES: PackLanguage[] = [{ key: 'en', label: 'English', family: 'en' }];

export { PRESET_AUTHOR, PRESET_LANGUAGES, PRESET_VERSION };
