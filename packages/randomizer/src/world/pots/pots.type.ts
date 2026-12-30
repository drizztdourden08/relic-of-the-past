/* @layer shared-game @kind types */
import type { PickField, SettingShares, SharesField, SwitchField, ValuesOfFields } from '../setting-pattern';

type PotFields = { way: PickField; contents: SharesField; keys: SwitchField; switches: SwitchField };

type PotCommon = Record<never, never>;

type PotSetting = ValuesOfFields<PotFields>;

type PotSecretKind = 'key' | 'switch';

interface PotRules {
  way: 'moved' | 'custom';
  contents: SettingShares;
  moves: readonly PotSecretKind[];
}

interface SeedPots {
  seed: number;
  places: Readonly<Record<string, PotRules>>;
}

interface PotFind {
  position: number;
  secret: number;
}

interface CheckSpot {
  room: number;
  x: number;
  y: number;
  floor: 0 | 1;
}

interface RoomFinds {
  room: number;
  finds: readonly PotFind[];
}

export type { CheckSpot, PotCommon, PotFields, PotFind, PotRules, PotSetting, RoomFinds, SeedPots };
