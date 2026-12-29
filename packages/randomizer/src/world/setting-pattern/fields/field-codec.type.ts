/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionSeed, OptionValue, OptionValues } from '../../options.type';
import type { FieldValue, SettingField } from '../setting-field.type';

interface FieldRow {
  suffix: string;
  part?: Text;
  seed: Pick<OptionSeed, 'kind' | 'choices' | 'range' | 'baseline'>;
}

type StoredValueOf = (suffix: string) => OptionValue | undefined;

interface FieldCodec<F extends SettingField, V extends FieldValue> {
  rows: (field: F) => readonly FieldRow[];
  read: (field: F, valueOf: StoredValueOf) => V;
  holds: (value: FieldValue) => value is V;
  write: (field: F, value: V) => OptionValues;
}

interface BoundField {
  rows: () => readonly FieldRow[];
  read: (valueOf: StoredValueOf) => FieldValue;
  write: (value: FieldValue) => OptionValues;
}

export type { BoundField, FieldCodec, FieldRow };
