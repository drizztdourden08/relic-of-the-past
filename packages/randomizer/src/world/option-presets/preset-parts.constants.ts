/* @layer shared-game @kind constants */
import { DUNGEON_ITEM_FAMILIES, DUNGEON_ITEM_OPTION_KEYS } from '../dungeon-items/dungeon-item-modes';
import { FAMILIES } from '../capacity/capacity-family';
import { capacityKeyOf } from '../capacity/capacity-option-keys';
import { MEDALLION_BLOCK } from '../medallions/medallion-block.constants';
import { MINIGAME_BLOCKS } from '../minigames/blocks';
import { POND_MODE_KEYS } from '../pond/pond-option-keys';
import { PROGRESSIVE_FAMILIES } from '../progressive/progressive-families.constants';
import { progressiveModeKeyOf } from '../progressive/progressive-mode-keys';
import { settingOfPreset, valuesOfSetting } from '../setting-pattern';
import { SHOP_MODE_KEY } from '../shops/shop-slot-options';
import type { OptionValues } from '../options.type';
import type { SettingBlock } from '../setting-pattern';

const sameFor = (keys: readonly string[], value: string): OptionValues => Object.fromEntries(keys.map((key) => [key, value]));

const presetValues = (block: SettingBlock, id: string): OptionValues => {
  const preset = block.presets.find((each) => each.id === id);
  if (preset === undefined) throw new Error(`the block ${block.key} has no preset ${id}`);
  return valuesOfSetting(block, settingOfPreset(block, preset));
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
  medallionsBySeed: presetValues(MEDALLION_BLOCK, 'by-seed'),
  medallionsOpen: presetValues(MEDALLION_BLOCK, 'open'),
  minigamesBySeed: Object.assign({}, ...MINIGAME_BLOCKS.map((block) => presetValues(block, 'fair'))) as OptionValues,
} as const satisfies Record<string, OptionValues>;

export { PRESET_PART };
