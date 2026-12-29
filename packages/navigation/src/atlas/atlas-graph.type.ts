/* @layer bridge-wasm @kind types */
import type { AtlasCell, AtlasPlaceId, AtlasPlaceRecord, AtlasWay, AtlasWayKind } from '@rotp/game-data/world-atlas';

interface AtlasPlace extends Pick<AtlasPlaceRecord, 'origin' | 'span'> {
  id: AtlasPlaceId;
  indoors: boolean;
  index: number;
  palace: number | null;
  isDarkRoom: boolean;
  isDarkWorld: boolean;
  nodes: Int32Array;
}

interface AtlasPassage {
  kind: AtlasWayKind | 'jump' | 'mirror' | 'flute';
  way: AtlasWay | null;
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

interface AtlasEdgeList {
  add: (from: number, to: number, cost: number, need?: number, passage?: number) => void;
  passageOf: (passage: AtlasPassage) => number;
}

type NodeAt = (place: AtlasPlaceId, cell: AtlasCell) => number;

export type { AtlasEdgeList, AtlasGraph, AtlasPassage, AtlasPlace, NodeAt };
