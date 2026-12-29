/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingPlace } from '../setting-pattern';

const TELLER_AREA: Readonly<Record<string, number>> = { 'kakariko': 0x11, 'lake-hylia': 0x35, 'dark-world': 0x51 };

const TELLER_PLACES: readonly SettingPlace[] = [
  { id: 'kakariko', label: msg('randomizer-world:block.tellers.kakariko') },
  { id: 'lake-hylia', label: msg('randomizer-world:block.tellers.lake-hylia') },
  { id: 'dark-world', label: msg('randomizer-world:block.tellers.dark-world') },
];

export { TELLER_AREA, TELLER_PLACES };
