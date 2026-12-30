/* @layer shared-game @kind types */
import type { PickField, RangeField, SettingFields, SharesField, SwitchField, ValuesOfFields } from '../setting-pattern';

type DropListId = 'hearts' | 'rupees' | 'magic' | 'bombs' | 'arrows' | 'mixed' | 'rich' | 'ground';

type DropId =
  | 'heart' | 'fairy' | 'rupee' | 'blue-rupee' | 'red-rupee' | 'magic' | 'full-magic'
  | 'bomb' | 'bombs-4' | 'bombs-8' | 'arrows-5' | 'arrows-10';

interface DropFields extends SettingFields {
  way: PickField;
  contents: SharesField;
  odds: SwitchField;
  chance: RangeField;
}

type DropSetting = ValuesOfFields<DropFields>;

interface SeedDropList {
  drops?: readonly DropId[];
  chance?: number;
}

type SeedDrops = Readonly<Partial<Record<DropListId, SeedDropList>>>;

export type { DropFields, DropId, DropListId, DropSetting, SeedDropList, SeedDrops };
