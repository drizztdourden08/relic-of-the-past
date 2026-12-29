/* @layer renderer-components @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FieldValue, SettingField } from '@rotp/randomizer';

type ReadText = (text: Text) => string;

const numberText = (field: Extract<SettingField, { kind: 'number' | 'range' }>, value: number, text: ReadText): string =>
  (field.valueText === undefined ? String(value) : text(field.valueText(value)));

const labelsOf = (of: Extract<SettingField, { kind: 'ticks' }>['of'], keep: (value: string) => boolean, text: ReadText): string =>
  of.filter(({ value }) => keep(value)).map(({ label }) => text(label)).join(', ');

const shareText = (field: Extract<SettingField, { kind: 'shares' }>, shares: Readonly<Record<string, number>>, text: ReadText): string =>
  field.of.filter(({ value }) => (shares[value] ?? 0) > 0)
    .map(({ value, label }) => `${text(label)} ${shares[value] ?? 0} %`).join(', ');

const rangeText = (field: Extract<SettingField, { kind: 'range' }>, [from, to]: readonly [number, number], text: ReadText): string =>
  (from === to ? numberText(field, from, text) : `${numberText(field, from, text)} - ${numberText(field, to, text)}`);

const readoutOfField = (field: SettingField, value: FieldValue, text: ReadText): string | boolean => {
  switch (field.kind) {
    case 'switch': return value === true;
    case 'number': return numberText(field, Number(value), text);
    case 'range': return rangeText(field, value as readonly [number, number], text);
    case 'pick': return labelsOf(field.of, (each) => each === value, text);
    case 'ticks': return labelsOf(field.of, (each) => (value as readonly string[]).includes(each), text) || '-';
    case 'shares': return shareText(field, value as Readonly<Record<string, number>>, text) || '-';
  }
};

export { numberText, readoutOfField };
export type { ReadText };
