/* @layer shared-game @kind constants */
import { itemNameText } from '../display-names/item-name-text';
import { ITEM } from '../item-ids';
import type { MedallionId } from '../item-groups';
import type { SettingChoice } from '../setting-pattern';

const MEDALLION_BY_VALUE: Readonly<Record<string, MedallionId>> = {
  ether: ITEM.ether,
  bombos: ITEM.bombos,
  quake: ITEM.quake,
};

const MEDALLION_CHOICES: readonly SettingChoice[] = Object.entries(MEDALLION_BY_VALUE).map(([value, item]) => ({
  value,
  get label() { return itemNameText(item); },
}));

export { MEDALLION_BY_VALUE, MEDALLION_CHOICES };
