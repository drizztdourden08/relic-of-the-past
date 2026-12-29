/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingPlace } from './setting-block.type';

/** The place that holds the one setting every place shares. */
const SHARED_PLACE: SettingPlace = { id: 'all', label: msg('randomizer-world:tpl.setting.everyPlace') };

export { SHARED_PLACE };
