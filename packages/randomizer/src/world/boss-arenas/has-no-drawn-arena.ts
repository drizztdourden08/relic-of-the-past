/* @layer shared-game @kind logic */
import { settingOfPlace } from '../setting-pattern';
import { BOSS_ARENAS } from './boss-arenas.constants';
import type { BlockSetting } from '../setting-pattern';

const hasNoDrawnArena = (setting: BlockSetting): boolean =>
  BOSS_ARENAS.every(({ id }) => settingOfPlace(setting, id)['boss'] !== 'by-seed');

export { hasNoDrawnArena };
