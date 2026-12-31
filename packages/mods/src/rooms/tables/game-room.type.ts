/* @layer packages @kind types */
type ObjectBytes = readonly [number, number, number];

interface GameRoom {
  floor: number;
  layout: number;
  layers: readonly (readonly ObjectBytes[])[];
  doors: readonly number[];
}

export type { GameRoom, ObjectBytes };
