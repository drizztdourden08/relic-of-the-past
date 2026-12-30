/* @layer bridge-wasm @kind types */
import type { AtlasPlaceId, AtlasPlaceRecord, AtlasWay } from '@rotp/game-data/world-atlas';

interface AtlasDoor {
  entrance: number;
  area: number;
  room: number;
}

interface AtlasDoorMove {
  door: AtlasDoor;
  leadsTo: AtlasDoor | null;
}

interface AtlasMoves {
  doors?: readonly AtlasDoorMove[];
}

type AtlasPlaces = ReadonlyMap<AtlasPlaceId, AtlasPlaceRecord>;

interface DoorPair {
  way: AtlasWay;
  back: AtlasWay;
}

interface DoorPairs {
  of: (door: AtlasDoor) => DoorPair | undefined;
  into: ReadonlyMap<AtlasPlaceId, readonly AtlasPlaceId[]>;
}

export type { AtlasDoorMove, AtlasMoves, AtlasPlaces, DoorPairs };
