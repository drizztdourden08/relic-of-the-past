/* @layer shared-game @kind constants */
import { heldNumber } from './held-number';
import type { NumberField } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const NUMBER_CODEC: FieldCodec<NumberField> = {
  rows: ({ min, max, start }) => [{ suffix: '', seed: { kind: 'range', range: { min, max }, baseline: start } }],
  read: (field, valueOf) => heldNumber(valueOf(''), field.start, field),
  write: (_field, value) => ({ '': value }),
};

export { NUMBER_CODEC };
