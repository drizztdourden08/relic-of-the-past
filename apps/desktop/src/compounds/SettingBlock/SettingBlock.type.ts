/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { BlockSetting, FieldValue, FieldValues, SettingBlock, SettingField, SettingFields, TickGroup } from '@rotp/randomizer';

interface SettingBlockProps {
  block: SettingBlock;
  setting: BlockSetting;
  presets?: ReactNode;
  onChange?: (next: BlockSetting) => void;
}

interface FieldListProps {
  fields: SettingFields;
  values: FieldValues;
  onChange?: (field: string, value: FieldValue) => void;
}

interface FieldControlProps {
  field: SettingField;
  value: FieldValue;
  label: string;
  onChange?: (value: FieldValue) => void;
}

interface PlaceFieldsProps {
  block: SettingBlock;
  setting: BlockSetting;
  onChange?: (next: BlockSetting) => void;
}

interface PlacePickerProps {
  places: SettingBlock['places'];
  place: string;
  onChange: (place: string) => void;
}

interface TickListProps {
  choices: Extract<SettingField, { kind: 'ticks' }>['of'];
  ticked: readonly string[];
  onChange?: (ticked: readonly string[]) => void;
}

interface TickGroupsProps extends TickListProps {
  groups: readonly TickGroup[];
}

export type { FieldControlProps, FieldListProps, PlaceFieldsProps, PlacePickerProps, SettingBlockProps, TickGroupsProps, TickListProps };
