/* @layer shared-game @kind constants */
import { itemNameText } from '../display-names/item-name-text';
import { ITEM } from '../item-ids';
import type { ItemId } from '@rotp/game-data';
import type { SettingChoice } from '../setting-pattern';

const PRIZE_BY_CHOICE: Readonly<Record<string, ItemId>> = {
  'green-pendant': ITEM.greenPendant,
  'blue-pendant': ITEM.bluePendant,
  'red-pendant': ITEM.redPendant,
  'crystal-1': ITEM.crystal1,
  'crystal-2': ITEM.crystal2,
  'crystal-3': ITEM.crystal3,
  'crystal-4': ITEM.crystal4,
  'crystal-5': ITEM.crystal5,
  'crystal-6': ITEM.crystal6,
  'crystal-7': ITEM.crystal7,
};

const PRIZE_CHOICES: readonly SettingChoice[] = Object.entries(PRIZE_BY_CHOICE).map(([value, item]) => ({
  value, get label() { return itemNameText(item); },
}));

const PENDANTS: ReadonlySet<ItemId> = new Set([ITEM.greenPendant, ITEM.bluePendant, ITEM.redPendant]);

export { PENDANTS, PRIZE_BY_CHOICE, PRIZE_CHOICES };
