/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionSeed, OptionValue, OptionValues } from '../../options.type';
import type { SettingField, ValueOfField } from '../setting-field.type';

/** One option row of a field: what follows the key of the field, and its name when a field has more than one row. */
interface FieldRow {
  suffix: string;
  part?: Text;
  seed: Pick<OptionSeed, 'kind' | 'choices' | 'range' | 'baseline'>;
}

/** Turns one kind of field into option rows and back. */
interface FieldCodec<F extends SettingField> {
  rows: (field: F) => readonly FieldRow[];
  read: (field: F, valueOf: (suffix: string) => OptionValue | undefined) => ValueOfField<F>;
  write: (field: F, value: ValueOfField<F>) => OptionValues;
}

export type { FieldCodec, FieldRow };
