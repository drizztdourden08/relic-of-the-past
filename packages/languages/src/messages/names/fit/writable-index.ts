/* @layer shared-game @kind logic */
import type { NameValue } from '../../variables/types';
import { MENU_FORM } from '../grammar/grammar.constants';
import type { NameEntry, NameIndex } from '../resolve/name-index.type';
import { closestLetters } from './closest-letters';
import type { GlyphReader } from './glyph-reader.type';

const writableValue = (value: NameValue, baseline: NameValue | null, reader: GlyphReader): NameValue => {
  const write = (text: string, before: string | undefined): string => (
    text === before ? text : closestLetters(text, reader)
  );
  const base = write(value.base, baseline?.base);
  if (!value.forms) return { ...value, base };
  const forms = Object.entries(value.forms).map(([form, text]): [string, string] => (
    [form, form === MENU_FORM ? text : write(text, baseline?.forms?.[form])]
  ));
  return { ...value, base, forms: Object.fromEntries(forms) };
};

const writableEntry = (entry: NameEntry, reader: GlyphReader): NameEntry => ({
  ...entry,
  layers: entry.layers.map((layer) => ({ ...layer, value: writableValue(layer.value, entry.baseline, reader) })),
});

const writableIndex = (index: NameIndex, reader: GlyphReader): NameIndex => (
  new Map([...index].map(([key, entry]) => [key, writableEntry(entry, reader)]))
);

export { writableIndex };
