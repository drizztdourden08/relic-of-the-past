/* @layer shared-game @kind logic */
import { settingOfPlace } from '../setting-pattern';
import type { BlockSetting } from '../setting-pattern';
import type { CheckGroup } from './check-scopes.type';

const readsOwnList = (setting: BlockSetting, groups: readonly CheckGroup[]): boolean =>
  groups.some(({ id }) => settingOfPlace(setting, id).way === 'chosen');

export { readsOwnList };
