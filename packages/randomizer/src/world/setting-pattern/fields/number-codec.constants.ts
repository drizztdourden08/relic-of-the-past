/* @layer shared-game @kind constants */
import { fieldValueIs } from '../field-value-is';
import { heldNumber } from './held-number';
import type { NumberField } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const NUMBER_CODEC: FieldCodec<NumberField, number> = {
  rows: ({ min, max, start }) => [{ suffix: '', seed: { kind: 'range', range: { min, max }, baseline: start } }],
  read: (field, valueOf) => heldNumber(valueOf(''), field.start, field),
  holds: fieldValueIs.count,
  write: (_field, value) => ({ '': value }),
};

export { NUMBER_CODEC };
