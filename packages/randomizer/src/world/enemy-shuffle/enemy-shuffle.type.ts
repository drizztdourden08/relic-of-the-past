/* @layer shared-game @kind types */
import type { EnemyPlace, EnemyRoom } from '@rotp/game-data';
import type { PickField, RangeField, SettingShares, SharesField, SwitchField, TicksField, ValuesOfFields } from '../setting-pattern';

type EnemyShuffleFields = { way: PickField; share: RangeField; room: PickField };

type EnemyShuffleCommon = { kinds: TicksField; often: SharesField; keys: SwitchField };

type EnemyShuffleShared = ValuesOfFields<EnemyShuffleCommon>;

type EnemyShareGroup = 'small' | 'flying' | 'soldiers' | 'large';

interface EnemyKind {
  id: string;
  name: string;
  group: EnemyShareGroup;
  types: readonly number[];
}

interface EnemyCast {
  groupOf: ReadonlyMap<number, EnemyShareGroup>;
  often: SettingShares;
}

interface EnemyRoomDraw {
  seed: string;
  room: EnemyRoom;
  percent: number;
  isOneKind: boolean;
  holder: number | undefined;
  cast: EnemyCast;
}

type Drawn = readonly [entry: number, type: number];

interface EnemySpot {
  place: EnemyPlace;
  others: readonly number[];
}

type EnemySwap = readonly [place: number, entry: number, type: number];

type EnemyKeyMove = readonly [room: number, entry: number];

interface SeedEnemies {
  places: readonly EnemySwap[];
  keys: readonly EnemyKeyMove[];
}

export type {
  Drawn, EnemyCast, EnemyKeyMove, EnemyKind, EnemyRoomDraw, EnemyShareGroup, EnemyShuffleCommon, EnemyShuffleFields,
  EnemyShuffleShared, EnemySpot, EnemySwap, SeedEnemies,
};
