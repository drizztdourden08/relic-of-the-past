/* @layer shared-game @kind logic */
import { partSuffixOf } from './fields/part-suffix-of';
import type { SettingBlock } from './setting-block.type';

/** The option keys of a block, without the suffix a field with several rows adds. */
const settingKeys = {
  shared: ({ key }: SettingBlock): string => `${key}_shared`,
  common: ({ key }: SettingBlock, field: string): string => `${key}${partSuffixOf(field)}`,
  place: (block: SettingBlock, place: string, field: string): string =>
    (block.places.length > 1 ? `${block.key}${partSuffixOf(place)}${partSuffixOf(field)}` : settingKeys.common(block, field)),
};

export { settingKeys };
