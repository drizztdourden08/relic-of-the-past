/* @layer shared-game @kind types */
interface EnemyKindFacts {
  health: number;
  safe?: boolean;
  flies?: boolean;
  wide?: boolean;
  splits?: boolean;
}

interface EnemyPlace {
  entry: number;
  type: number;
  x: number;
  y: number;
  floor?: number;
  ground?: number;
}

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

export type { EnemyPlace, EnemyPlaces, EnemyRoom };
