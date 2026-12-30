/* @layer bridge-wasm @kind types */
import type { AtlasCell, AtlasPlaceId, AtlasPlaceRecord, AtlasWay, AtlasWayKind } from '@rotp/game-data/world-atlas';

interface AtlasPlace extends Pick<AtlasPlaceRecord, 'origin' | 'span'> {
  id: AtlasPlaceId;
  indoors: boolean;
  index: number;
  palace: number | null;
  isDarkRoom: boolean;
  isDarkWorld: boolean;
  layout: string | null;
  shuts: ReadonlySet<AtlasCell>;
  opens: ReadonlySet<AtlasCell>;
  nodes: Int32Array;
}

interface AtlasPassage {
  kind: AtlasWayKind | 'jump' | 'mirror' | 'flute';
  way: AtlasWay | null;
  landing?: number;
}

interface AtlasGraph {
  places: readonly AtlasPlace[];
  placeOf: ReadonlyMap<AtlasPlaceId, number>;
  count: number;
  place: Uint16Array;
  cell: Uint16Array;
  swims: Uint8Array;
  need: Uint16Array;
  needs: readonly string[];
  first: Uint32Array;
  to: Uint32Array;
  cost: Uint16Array;
  edgeNeed: Uint16Array;
  passage: Uint16Array;
  passages: readonly AtlasPassage[];
  mirror: Int32Array;
  flights: readonly number[];
}

type NodeAt = (place: AtlasPlaceId, cell: AtlasCell) => number;

export type { AtlasGraph, AtlasPassage, AtlasPlace, NodeAt };
