/* @layer shared-game @kind logic */
import { NUMBER_CODEC } from './number-codec.constants';
import { PICK_CODEC } from './pick-codec.constants';
import { RANGE_CODEC } from './range-codec.constants';
import { SHARES_CODEC } from './shares-codec.constants';
import { SWITCH_CODEC } from './switch-codec.constants';
import { TICKS_CODEC } from './ticks-codec.constants';
import type { FieldValue, SettingField } from '../setting-field.type';
import type { BoundField, FieldCodec } from './field-codec.type';

const bind = <F extends SettingField, V extends FieldValue>(codec: FieldCodec<F, V>, field: F): BoundField => ({
  rows: () => codec.rows(field),
  read: (valueOf) => codec.read(field, valueOf),
  write: (value) => {
    if (!codec.holds(value)) throw new Error(`a ${field.kind} field cannot hold ${JSON.stringify(value)}`);
    return codec.write(field, value);
  },
});

const boundField = (field: SettingField): BoundField => {
  switch (field.kind) {
    case 'pick': return bind(PICK_CODEC, field);
    case 'number': return bind(NUMBER_CODEC, field);
    case 'range': return bind(RANGE_CODEC, field);
    case 'switch': return bind(SWITCH_CODEC, field);
    case 'ticks': return bind(TICKS_CODEC, field);
    case 'shares': return bind(SHARES_CODEC, field);
  }
};

export { boundField };
