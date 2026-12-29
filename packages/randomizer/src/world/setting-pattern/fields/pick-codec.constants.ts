/* @layer shared-game @kind constants */
import type { PickField } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const PICK_CODEC: FieldCodec<PickField> = {
  rows: ({ of, start }) => [{
    suffix: '',
    seed: { kind: 'choice', choices: of.map(({ value, label }, index) => ({ value, label, sourceValue: index })), baseline: start },
  }],
  read: ({ of, start }, valueOf) => {
    const stored = String(valueOf('') ?? start);
    return of.some(({ value }) => value === stored) ? stored : start;
  },
  write: (_field, value) => ({ '': value }),
};

export { PICK_CODEC };
