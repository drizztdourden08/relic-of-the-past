/* @layer shared-game-data @kind types */

type PotRow = readonly [position: number, secret: number, group?: number];

type PotFile = Readonly<Record<string, Readonly<Record<string, readonly PotRow[]>>>>;

interface PotRecord {
  position: number;
  secret: number;
  group: number | null;
  isFixed: boolean;
}

interface PotRoom {
  place: string;
  room: number;
  pots: readonly PotRecord[];
}

export type { PotFile, PotRecord, PotRoom, PotRow };
