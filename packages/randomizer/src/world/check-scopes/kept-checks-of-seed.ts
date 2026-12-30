/* @layer shared-game @kind logic */
import { isLedOff, settingOfPlace, settingOfValues } from '../setting-pattern';
import { CHECK_SCOPES } from './check-scope-list.constants';
import { keptOfGroup } from './kept-of-group';
import { ownListOf } from './own-list-of';
import type { LocationKey } from '../location-key';
import type { PartialOptionValues } from '../options.type';

const keptChecksOfSeed = (seed: string, values: PartialOptionValues): ReadonlySet<LocationKey> =>
  new Set(CHECK_SCOPES.flatMap(({ block, groups }) => {
    const setting = settingOfValues(block, values);
    if (isLedOff(block, setting)) return [];
    const own = ownListOf(setting);
    return groups.flatMap((group) =>
      keptOfGroup(`${seed}:${block.key}:${group.id}`, group, settingOfPlace(setting, group.id), own));
  }));

export { keptChecksOfSeed };
