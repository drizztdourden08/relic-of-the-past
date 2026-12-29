/* @layer shared-game @kind constants */
import { fieldValueIs } from '../field-value-is';
import type { PickField } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const PICK_CODEC: FieldCodec<PickField, string> = {
  rows: ({ of, start }) => [{
    suffix: '',
    seed: { kind: 'choice', choices: of.map(({ value, label }, index) => ({ value, label, sourceValue: index })), baseline: start },
  }],
  read: ({ of, start }, valueOf) => {
    const stored = String(valueOf('') ?? start);
    return of.some(({ value }) => value === stored) ? stored : start;
  },
  holds: fieldValueIs.text,
  write: (_field, value) => ({ '': value }),
};

export { PICK_CODEC };
