/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

type SettingRange = readonly [number, number];

type SettingShares = Readonly<Record<string, number>>;

type FieldValue = string | number | boolean | SettingRange | readonly string[] | SettingShares;

type FieldValues = Readonly<Record<string, FieldValue>>;

interface SettingChoice {
  value: string;
  label: Text;
  help?: Text;
}

interface FieldBase {
  label: Text;
  help?: Text;
  /** Leaves the field out of the form while another field of the same place makes it idle. */
  shown?: (values: FieldValues) => boolean;
}

/** One choice out of a few. The way of a place (original, by seed, custom) is a pick too. */
interface PickField extends FieldBase {
  kind: 'pick';
  of: readonly SettingChoice[];
  start: string;
}

interface NumberField extends FieldBase {
  kind: 'number';
  min: number;
  max: number;
  step?: number;
  start: number;
  valueText?: (value: number) => Text;
}

/** Two ends. The same value at both ends is fixed, apart lets the seed pick inside. */
interface RangeField extends FieldBase {
  kind: 'range';
  min: number;
  max: number;
  step?: number;
  start: SettingRange;
  valueText?: (value: number) => Text;
}

interface SwitchField extends FieldBase {
  kind: 'switch';
  start: boolean;
}

/** What may take part. */
interface TicksField extends FieldBase {
  kind: 'ticks';
  of: readonly SettingChoice[];
  start: readonly string[];
}

/** How often each part comes, in percent. The shares always make 100 together. */
interface SharesField extends FieldBase {
  kind: 'shares';
  of: readonly SettingChoice[];
  start: SettingShares;
}

type SettingField = PickField | NumberField | RangeField | SwitchField | TicksField | SharesField;

type FieldKind = SettingField['kind'];

type SettingFields = Readonly<Record<string, SettingField>>;

type ValueOfField<F extends SettingField> =
  F extends PickField ? string
    : F extends NumberField ? number
      : F extends RangeField ? SettingRange
        : F extends SwitchField ? boolean
          : F extends TicksField ? readonly string[]
            : SettingShares;

type ValuesOfFields<F extends SettingFields> = { readonly [K in keyof F]: ValueOfField<F[K]> };

export type {
  FieldKind, FieldValue, FieldValues, NumberField, PickField, RangeField, SettingChoice, SettingField, SettingFields,
  SettingRange, SettingShares, SharesField, SwitchField, TicksField, ValueOfField, ValuesOfFields,
};
