/* @layer shared-game @kind types */
type EnemyGround = 0 | 1 | 2;

interface EnemyKindFacts {
  health: number;
  safe?: boolean;
  flies?: boolean;
  wide?: boolean;
}

type EnemyPlace = readonly [entry: number, type: number, x: number, y: number, floor: number, ground: EnemyGround];

interface EnemyRoom {
  set: number;
  area: string;
  key?: readonly number[];
  clear?: boolean;
  places: readonly EnemyPlace[];
}

interface EnemyPlaces {
  kinds: Readonly<Record<string, EnemyKindFacts>>;
  sets: Readonly<Record<string, readonly number[]>>;
  rooms: Readonly<Record<string, EnemyRoom>>;
  outdoors: Readonly<Record<string, EnemyRoom>>;
}

export type { EnemyGround, EnemyKindFacts, EnemyPlace, EnemyPlaces, EnemyRoom };
