/* @layer shared-game @kind logic */
import type { FieldValue, SettingRange, SettingShares } from './setting-field.type';

const isListOf = (value: FieldValue, type: 'number' | 'string'): boolean =>
  Array.isArray(value) && value.every((each) => typeof each === type);

const fieldValueIs = {
  text: (value: FieldValue): value is string => typeof value === 'string',
  count: (value: FieldValue): value is number => typeof value === 'number',
  flag: (value: FieldValue): value is boolean => typeof value === 'boolean',
  range: (value: FieldValue): value is SettingRange => isListOf(value, 'number') && Object.keys(value).length === 2,
  list: (value: FieldValue): value is readonly string[] => isListOf(value, 'string'),
  shares: (value: FieldValue): value is SettingShares => typeof value === 'object' && !Array.isArray(value),
};

export { fieldValueIs };
