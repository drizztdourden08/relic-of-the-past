/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { fieldValueIs } from '../setting-pattern';
import { GEAR_FIELDS } from './gear-fields.constants';
import { LEVEL_KINDS } from './gear-preview.constants';
import type { BlockSetting, FieldValue, RangeField, SettingRange, TicksField } from '../setting-pattern';

const tickedNames = ({ of }: TicksField, ticked: readonly string[]): string[] =>
  of.filter(({ value }) => ticked.includes(value)).map(({ label }) => optionText(label));

const levelNames = (valueText: NonNullable<RangeField['valueText']>, [from, to]: SettingRange): string =>
  Array.from({ length: to - from + 1 }, (_, step) => optionText(valueText(from + step))).join(' / ');

const rangeLine = (id: string, field: RangeField, range: SettingRange): string => {
  const [from, to] = range;
  const { label, valueText } = field;
  if (LEVEL_KINDS.has(id) && valueText !== undefined) {
    return from === to ? levelNames(valueText, range) : `${optionText(label)}: ${levelNames(valueText, range)}`;
  }
  return `${optionText(label)}: ${from === to ? from : `${from}-${to}`}`;
};

const bottleNames = (contents: FieldValue | undefined): string =>
  (contents !== undefined && fieldValueIs.list(contents) ? ` (${tickedNames(GEAR_FIELDS.contents, contents).join(' / ')})` : '');

const linesOf = (values: Readonly<Record<string, FieldValue>>): string[] =>
  Object.entries(GEAR_FIELDS).flatMap(([id, field]) => {
    const value = values[id];
    if (value === undefined || id === 'contents') return [];
    if (field.kind === 'ticks' && fieldValueIs.list(value)) return tickedNames(field, value);
    if (field.kind !== 'range' || !fieldValueIs.range(value) || value[1] === field.min) return [];
    return [`${rangeLine(id, field, value)}${id === 'bottles' ? bottleNames(values['contents']) : ''}`];
  });

const gearPreview = ({ common }: BlockSetting): readonly Text[] => (linesOf(common).length === 0
  ? [msg('randomizer-world:block.gear.preview.nothing')]
  : [msg('randomizer-world:block.gear.preview', { get gear() { return linesOf(common).join(', '); } })]);

export { gearPreview };
