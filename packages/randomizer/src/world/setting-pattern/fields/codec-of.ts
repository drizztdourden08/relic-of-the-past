/* @layer shared-game @kind logic */
import { NUMBER_CODEC } from './number-codec.constants';
import { PICK_CODEC } from './pick-codec.constants';
import { RANGE_CODEC } from './range-codec.constants';
import { SHARES_CODEC } from './shares-codec.constants';
import { SWITCH_CODEC } from './switch-codec.constants';
import { TICKS_CODEC } from './ticks-codec.constants';
import type { FieldKind, FieldValue, SettingField } from '../setting-field.type';
import type { OptionValue, OptionValues } from '../../options.type';
import type { FieldCodec, FieldRow } from './field-codec.type';

interface AnyCodec {
  rows: (field: SettingField) => readonly FieldRow[];
  read: (field: SettingField, valueOf: (suffix: string) => OptionValue | undefined) => FieldValue;
  write: (field: SettingField, value: FieldValue) => OptionValues;
}

const CODECS: { readonly [K in FieldKind]: FieldCodec<Extract<SettingField, { kind: K }>> } = {
  pick: PICK_CODEC,
  number: NUMBER_CODEC,
  range: RANGE_CODEC,
  switch: SWITCH_CODEC,
  ticks: TICKS_CODEC,
  shares: SHARES_CODEC,
};

const codecOf = (field: SettingField): AnyCodec => CODECS[field.kind] as unknown as AnyCodec;

export { codecOf };
