/* @layer shared-game @kind constants */
import { fieldValueIs } from '../field-value-is';
import { partSuffixOf } from './part-suffix-of';
import type { TicksField } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const TICKS_CODEC: FieldCodec<TicksField, readonly string[]> = {
  rows: ({ of, start }) => of.map(({ value, label }) => ({
    suffix: partSuffixOf(value), part: label, seed: { kind: 'toggle', baseline: start.includes(value) },
  })),
  read: ({ of, start }, valueOf) => of.map(({ value }) => value).filter((value) => {
    const stored = valueOf(partSuffixOf(value));
    return typeof stored === 'boolean' ? stored : start.includes(value);
  }),
  holds: fieldValueIs.list,
  write: ({ of }, ticked) => Object.fromEntries(of.map(({ value }) => [partSuffixOf(value), ticked.includes(value)])),
};

export { TICKS_CODEC };
