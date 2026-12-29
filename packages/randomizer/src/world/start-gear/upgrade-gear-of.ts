/* @layer shared-game @kind logic */
import { capacityPlansOf } from '../capacity/family-plan';
import { UPGRADE_GEAR } from './upgrade-gear.constants';
import type { ItemKey } from '../item-ids';
import type { GearLevels, GearWorld } from './gear-setting.type';

const upgradeGearOf = (levels: GearLevels, { capacity, capacityProgressive }: GearWorld): ItemKey[] => {
  const plans = capacityPlansOf(capacity, capacityProgressive);
  return UPGRADE_GEAR.flatMap(({ count, family, single }) => {
    const planned = plans[family].items.slice(0, levels[count]);
    if (capacity[family].mode === 'custom') return planned;
    return [...planned, ...Array<ItemKey>(levels[count] - planned.length).fill(single)];
  });
};

export { upgradeGearOf };
