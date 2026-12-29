/* @layer shared-game @kind logic */
import { settingOfPlace } from './setting-of-place';
import type { BlockSetting, SettingBlock } from './setting-block.type';
import type { FieldValues, SettingFields } from './setting-field.type';

const countedFields = (fields: SettingFields, values: FieldValues): unknown[] =>
  Object.entries(fields).flatMap(([id, field]) => (field.shown?.(values) === false ? [] : [[id, values[id]]]));

const countedOf = (block: SettingBlock, setting: BlockSetting): string => JSON.stringify([
  countedFields(block.common ?? {}, setting.common),
  ...block.places.map(({ id }) => countedFields(block.fields, settingOfPlace(setting, id))),
]);

/** True when two settings lead to the same seed. A field that is idle, and a place that shares, do not count. */
const isSameSetting = (block: SettingBlock, one: BlockSetting, other: BlockSetting): boolean =>
  countedOf(block, one) === countedOf(block, other);

export { isSameSetting };
