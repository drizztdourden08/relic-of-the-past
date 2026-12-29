/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionGroupId } from '../options.type';
import type { FieldValues, SettingFields, ValuesOfFields } from './setting-field.type';

interface SettingPlace {
  id: string;
  label: Text;
}

interface BlockSetting<P extends SettingFields = SettingFields, C extends SettingFields = SettingFields> {
  /** One setting for every place, kept under the place `all`. */
  shared: boolean;
  /** The fields that count for the whole block. */
  common: ValuesOfFields<C>;
  /** The fields of each place, by place id. */
  places: Readonly<Record<string, ValuesOfFields<P>>>;
}

interface SettingPreset {
  id: string;
  label: Text;
  help: Text;
  /** What it changes from the start values, for every place alike. */
  place?: FieldValues;
  common?: FieldValues;
}

interface SettingBlock<P extends SettingFields = SettingFields, C extends SettingFields = SettingFields> {
  /** Starts every option key of the block, such as `medallions`. Only a-z, 0-9 and _. */
  key: string;
  label: Text;
  help?: Text;
  /** The option group, which decides the tab of the form. */
  group: OptionGroupId;
  places: readonly SettingPlace[];
  sharedStart?: boolean;
  fields: P;
  common?: C;
  presets: readonly SettingPreset[];
  /** What the seed will do, one short line each. */
  preview: (setting: BlockSetting) => readonly Text[];
  /** Why the setting cannot work, or null. */
  problem?: (setting: BlockSetting) => Text | null;
}

export type { BlockSetting, SettingBlock, SettingPlace, SettingPreset };
