/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BlockSetting, FieldValue, FieldValues, SettingBlock, SettingField, SettingFields, TickGroup } from '@rotp/randomizer';

interface SettingBlockProps {
  block: SettingBlock;
  setting: BlockSetting;
  presets?: ReactNode;
  refusal?: Text | null;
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

interface BlockPartProps {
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

export type {
  BlockPartProps, FieldControlProps, FieldListProps, PlacePickerProps, SettingBlockProps, TickGroupsProps, TickListProps,
};
