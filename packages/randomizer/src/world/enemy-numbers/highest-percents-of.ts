/* @layer shared-game @kind logic */
import { settingOfPlace } from '../setting-pattern';
import type { BlockSetting } from '../setting-pattern';
import type { EnemyGroupId, GroupPercents, PercentFields } from './enemy-numbers.type';

const highestPercentsOf = (setting: BlockSetting): GroupPercents => {
  const highest = (id: EnemyGroupId): number => settingOfPlace(setting as BlockSetting<PercentFields>, id).percent[1];
  return { small: highest('small'), soldiers: highest('soldiers'), large: highest('large'), bosses: highest('bosses') };
};

export { highestPercentsOf };
