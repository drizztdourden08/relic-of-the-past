/* @layer shared-game @kind logic */
import { settingOfPlace } from '../setting-pattern';
import { ENEMY_AREAS } from './enemy-areas.constants';
import { ENEMY_WAY } from './enemy-choices.constants';
import type { BlockSetting } from '../setting-pattern';

const areEnemiesOriginal = (setting: BlockSetting): boolean =>
  ENEMY_AREAS.every(({ id }) => settingOfPlace(setting, id).way === ENEMY_WAY.original);

export { areEnemiesOriginal };
