/* @layer shared-game @kind constants */
import { DUNGEON_ITEM_FAMILIES, DUNGEON_ITEM_OPTION_KEYS } from '../dungeon-items/dungeon-item-modes';
import { FAMILIES } from '../capacity/capacity-family';
import { capacityKeyOf } from '../capacity/capacity-option-keys';
import { MEDALLION_BLOCK } from '../medallions/medallion-block.constants';
import { POND_MODE_KEYS } from '../pond/pond-option-keys';
import { PROGRESSIVE_FAMILIES } from '../progressive/progressive-families.constants';
import { progressiveModeKeyOf } from '../progressive/progressive-mode-keys';
import { settingOfPreset, valuesOfSetting } from '../setting-pattern';
import { SHOP_MODE_KEY } from '../shops/shop-slot-options';
import type { OptionValues } from '../options.type';

const sameFor = (keys: readonly string[], value: string): OptionValues => Object.fromEntries(keys.map((key) => [key, value]));

const medallions = (id: string): OptionValues => {
  const preset = MEDALLION_BLOCK.presets.find((each) => each.id === id);
  if (preset === undefined) throw new Error(`the medallion block has no preset ${id}`);
  return valuesOfSetting(MEDALLION_BLOCK, settingOfPreset(MEDALLION_BLOCK, preset));
};

/** Parts several presets share. */
const PRESET_PART = {
  plainShopsAndPonds: {
    [SHOP_MODE_KEY]: 'vanilla',
    ...sameFor(Object.values(POND_MODE_KEYS), 'capacity'),
    ...sameFor(FAMILIES.map(({ id }) => capacityKeyOf(id, 'mode')), 'vanilla'),
  },
  keysAnywhere: sameFor(DUNGEON_ITEM_FAMILIES.map((family) => DUNGEON_ITEM_OPTION_KEYS[family]), 'any_world'),
  tiersInAnyOrder: sameFor(PROGRESSIVE_FAMILIES.map(({ id }) => progressiveModeKeyOf(id)), 'random'),
  medallionsBySeed: medallions('by-seed'),
  medallionsOpen: medallions('open'),
} as const satisfies Record<string, OptionValues>;

export { PRESET_PART };
