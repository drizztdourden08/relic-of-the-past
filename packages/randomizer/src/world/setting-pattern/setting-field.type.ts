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
  shown?: (values: FieldValues) => boolean;
}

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

interface TickGroup {
  id: string;
  of: readonly string[];
  label: (ticked: number) => Text;
}

interface TicksField extends FieldBase {
  kind: 'ticks';
  of: readonly SettingChoice[];
  start: readonly string[];
  groups?: readonly TickGroup[];
}

interface SharesField extends FieldBase {
  kind: 'shares';
  of: readonly SettingChoice[];
  start: SettingShares;
}

type SettingField = PickField | NumberField | RangeField | SwitchField | TicksField | SharesField;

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
  FieldValue, FieldValues, NumberField, PickField, RangeField, SettingChoice, SettingField, SettingFields,
  SettingRange, SettingShares, SharesField, SwitchField, TickGroup, TicksField, ValuesOfFields,
};
