/* @layer shared-game @kind constants */
import type { SwitchField } from '../setting-field.type';
import type { FieldCodec } from './field-codec.type';

const SWITCH_CODEC: FieldCodec<SwitchField> = {
  rows: ({ start }) => [{ suffix: '', seed: { kind: 'toggle', baseline: start } }],
  read: ({ start }, valueOf) => {
    const stored = valueOf('');
    return typeof stored === 'boolean' ? stored : start;
  },
  write: (_field, value) => ({ '': value }),
};

export { SWITCH_CODEC };
