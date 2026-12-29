/* @layer renderer-components @kind logic */
import { fieldValueIs } from '@rotp/randomizer';
import type { FieldValue, NumberField, RangeField, SettingField } from '@rotp/randomizer';
import { NOTHING } from './readout-of-field.constants';
import { numberText } from './number-text';
import type { ReadText } from './readout-of-field.type';

const amountText = (field: NumberField | RangeField, value: FieldValue, text: ReadText): string => {
  if (!fieldValueIs.range(value)) return numberText(field, Number(value), text);
  const [from, to] = value;
  return from === to ? numberText(field, from, text) : `${numberText(field, from, text)} - ${numberText(field, to, text)}`;
};

const partsText = (field: Extract<SettingField, { of: unknown }>, value: FieldValue, text: ReadText): string => {
  if (fieldValueIs.shares(value)) {
    return field.of.filter((part) => (value[part.value] ?? 0) > 0)
      .map((part) => `${text(part.label)} ${value[part.value] ?? 0} %`).join(', ');
  }
  const picked = fieldValueIs.list(value) ? value : [value];
  return field.of.filter((part) => picked.includes(part.value)).map((part) => text(part.label)).join(', ');
};

const readoutOfField = (field: SettingField, value: FieldValue, text: ReadText): string | boolean => {
  if (field.kind === 'switch') return value === true;
  if ('of' in field) return partsText(field, value, text) || NOTHING;
  return amountText(field, value, text);
};

export { readoutOfField };
