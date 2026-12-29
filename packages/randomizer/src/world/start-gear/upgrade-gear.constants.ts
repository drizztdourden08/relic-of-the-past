/* @layer shared-game @kind constants */
import { ITEM } from '../item-ids';

const UPGRADE_GEAR = [
  { count: 'bombbag', family: 'explosives', single: ITEM.bombUpgradePlus5 },
  { count: 'quiver', family: 'projectiles', single: ITEM.arrowUpgradePlus5 },
  { count: 'magic', family: 'meter', single: ITEM.magicUpgradeHalf },
] as const;

export { UPGRADE_GEAR };
