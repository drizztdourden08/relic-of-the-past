/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionGroupId, PartialOptionValues } from '../options.type';
import type { FieldValues, SettingFields, ValuesOfFields } from './setting-field.type';

interface SettingPlace {
  id: string;
  label: Text;
}

interface BlockSetting<P extends SettingFields = SettingFields, C extends SettingFields = SettingFields> {
  shared: boolean;
  common: ValuesOfFields<C>;
  places: Readonly<Record<string, ValuesOfFields<P>>>;
}

interface SettingPreset {
  id: string;
  label: Text;
  help: Text;
  place?: FieldValues;
  common?: FieldValues;
}

interface SettingBlock<P extends SettingFields = SettingFields, C extends SettingFields = SettingFields> {
  key: string;
  label: Text;
  help?: Text;
  group: OptionGroupId;
  places: readonly SettingPlace[];
  sharedStart?: boolean;
  used?: (values: PartialOptionValues) => boolean;
  fields: P;
  common?: C;
  lead?: string;
  commonIdle?: (setting: BlockSetting) => boolean;
  presets: readonly SettingPreset[];
  preview: (setting: BlockSetting) => readonly Text[];
  problem?: (setting: BlockSetting) => Text | null;
}

export type { BlockSetting, SettingBlock, SettingPlace, SettingPreset };
