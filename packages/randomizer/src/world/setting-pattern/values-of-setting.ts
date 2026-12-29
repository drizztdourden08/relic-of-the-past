/* @layer shared-game @kind logic */
import { entryOf } from '../../checked-access';
import { boundField } from './fields/bound-field';
import { placesOfBlock } from './places-of-block';
import { settingKeys } from './setting-keys';
import type { OptionValue, OptionValues } from '../options.type';
import type { BlockSetting, SettingBlock } from './setting-block.type';
import type { FieldValues, SettingFields } from './setting-field.type';

const writeFields = (fields: SettingFields, held: FieldValues, keyOf: (field: string) => string): [string, OptionValue][] =>
  Object.entries(fields).flatMap(([id, field]) => Object.entries(boundField(field).write(entryOf(held, id)))
    .map(([suffix, value]): [string, OptionValue] => [`${keyOf(id)}${suffix}`, value]));

const valuesOfSetting = (block: SettingBlock, { shared, common, places }: BlockSetting): OptionValues => ({
  ...(block.places.length > 1 ? { [settingKeys.shared(block)]: shared } : {}),
  ...Object.fromEntries(writeFields(block.common ?? {}, common, (id) => settingKeys.common(block, id))),
  ...Object.fromEntries(placesOfBlock(block).flatMap(({ id: place }) =>
    writeFields(block.fields, entryOf(places, place), (id) => settingKeys.place(block, place, id)))),
});

export { valuesOfSetting };
