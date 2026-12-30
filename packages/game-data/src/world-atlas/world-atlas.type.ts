/* @layer shared-game @kind types */

type AtlasPlaceId = string;

type AtlasCell = number;

type AtlasDirection = 0 | 1 | 2 | 3;

type AtlasWayKind =
  | 'door' | 'stairs' | 'hole' | 'entrance' | 'warp' | 'whirlpool' | 'border' | 'hookshot' | 'edge' | 'trick';

type AtlasMove = readonly [from: AtlasCell, to: AtlasCell, cost: number];

type AtlasThing = readonly [need: string, floor: number, row: number, column: number, rows: number, columns: number];

type AtlasAsk = readonly [need: string, cells: readonly AtlasCell[]];

type AtlasBorder = readonly [direction: AtlasDirection, line: number, first: number, last: number];

interface AtlasWay {
  kind: AtlasWayKind;
  from: AtlasCell;
  walk: AtlasDirection;
  to: AtlasPlaceId;
  land: AtlasCell;
  cost: number;
  needs?: readonly string[];
  entrance?: number;
  asLink?: boolean;
  layouts?: readonly string[];
}

interface AtlasPlaceRecord {
  origin: readonly [x: number, y: number];
  span: number;
  palace?: number;
  dark?: boolean;
  darkWorld?: boolean;
  rows: readonly string[];
  lower?: readonly string[];
  walls?: readonly (readonly [cell: AtlasCell, direction: AtlasDirection])[];
  moves?: readonly AtlasMove[];
  things?: readonly AtlasThing[];
  asks?: readonly AtlasAsk[];
  borders?: readonly AtlasBorder[];
  layout?: string;
  shuts?: readonly AtlasCell[];
  opens?: readonly AtlasCell[];
  ways: readonly AtlasWay[];
}

interface AtlasSpots {
  place: AtlasPlaceId;
  cells: readonly AtlasCell[];
}

interface AtlasCheckRecord extends AtlasSpots {
  door?: AtlasSpots;
}

interface AtlasFile {
  places: Readonly<Record<AtlasPlaceId, AtlasPlaceRecord>>;
  checks?: Readonly<Record<string, AtlasCheckRecord>>;
  flights?: readonly { landing: number; place: AtlasPlaceId; cell: AtlasCell }[];
}

export type {
  AtlasBorder, AtlasCell, AtlasCheckRecord, AtlasFile, AtlasPlaceId, AtlasPlaceRecord, AtlasSpots, AtlasThing, AtlasWay, AtlasWayKind,
};
