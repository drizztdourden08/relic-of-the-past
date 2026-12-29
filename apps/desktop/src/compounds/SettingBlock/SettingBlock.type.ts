/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { BlockSetting, FieldValue, FieldValues, SettingBlock, SettingField, SettingFields } from '@rotp/randomizer';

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

export type { FieldControlProps, FieldListProps, PlaceFieldsProps, PlacePickerProps, SettingBlockProps };
