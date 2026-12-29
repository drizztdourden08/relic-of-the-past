/* @layer shared-game @kind logic */
import { settingOfPlace } from '../setting-pattern';
import { ENEMY_GROUPS } from './enemy-groups.constants';
import type { BlockSetting } from '../setting-pattern';
import type { PercentFields } from './enemy-numbers.type';

const mostPercentOf = (setting: BlockSetting): number =>
  Math.max(...ENEMY_GROUPS.map(({ id }) => settingOfPlace(setting as BlockSetting<PercentFields>, id).percent[1]));

export { mostPercentOf };
