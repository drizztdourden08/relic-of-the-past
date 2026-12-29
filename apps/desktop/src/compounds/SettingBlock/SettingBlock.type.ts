/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { BlockSetting, FieldValue, FieldValues, SettingBlock, SettingField, SettingFields } from '@rotp/randomizer';

interface SettingBlockProps {
  block: SettingBlock;
  setting: BlockSetting;
  /** The preset bar, which belongs to the view because it reads and writes the player's own presets. */
  presets?: ReactNode;
  onChange?: (next: BlockSetting) => void;
}

interface FieldListProps {
  fields: SettingFields;
  values: FieldValues;
  onChange?: (field: string, value: FieldValue) => void;
}

interface FieldControlProps<F extends SettingField = SettingField, V extends FieldValue = FieldValue> {
  field: F;
  value: V;
  label: string;
  onChange?: (value: V) => void;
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
