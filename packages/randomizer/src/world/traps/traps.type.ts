/* @layer shared-game @kind types */
import type { ItemId, TRAP_ITEMS } from '@rotp/game-data';
import type { PickField, RangeField, SettingFields, SettingShares, SharesField } from '../setting-pattern';

type TrapKind = keyof typeof TRAP_ITEMS;

interface TrapFields extends SettingFields {
  share: RangeField;
  kinds: SharesField;
  bees: RangeField;
  seconds: RangeField;
  take: RangeField;
  look: PickField;
}

interface SeedTraps {
  draw: string;
  share: number;
  kinds: SettingShares;
  bees: number;
  seconds: number;
  take: number;
  looks: readonly (ItemId | null)[];
}

export type { SeedTraps, TrapFields, TrapKind };
