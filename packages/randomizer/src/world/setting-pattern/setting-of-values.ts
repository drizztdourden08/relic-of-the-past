/* @layer shared-game @kind logic */
import { codecOf } from './fields/codec-of';
import { placesOfBlock } from './places-of-block';
import { settingKeys } from './setting-keys';
import type { PartialOptionValues } from '../options.type';
import type { BlockSetting, SettingBlock } from './setting-block.type';
import type { FieldValues, SettingFields } from './setting-field.type';

const readFields = (fields: SettingFields, values: PartialOptionValues, keyOf: (field: string) => string): FieldValues =>
  Object.fromEntries(Object.entries(fields)
    .map(([id, field]) => [id, codecOf(field).read(field, (suffix) => values[`${keyOf(id)}${suffix}`])]));

/** The setting a snapshot holds. A missing or impossible value reads as the start value. */
const settingOfValues = <P extends SettingFields, C extends SettingFields>(
  block: SettingBlock<P, C>, values: PartialOptionValues,
): BlockSetting<P, C> => {
  const stored = values[settingKeys.shared(block)];
  return {
    shared: block.places.length > 1 && (typeof stored === 'boolean' ? stored : block.sharedStart ?? true),
    common: readFields(block.common ?? {}, values, (id) => settingKeys.common(block, id)) as BlockSetting<P, C>['common'],
    places: Object.fromEntries(placesOfBlock(block).map(({ id: place }) =>
      [place, readFields(block.fields, values, (id) => settingKeys.place(block, place, id))])) as BlockSetting<P, C>['places'],
  };
};

export { settingOfValues };
