/* @layer bridge-wasm @kind types */
import type { AtlasCheckRecord, AtlasPlaceId, AtlasPlaceRecord, AtlasSpots, AtlasWay } from '@rotp/game-data/world-atlas';

interface AtlasDoor {
  entrance: number;
  area: number;
  room: number;
}

interface MovedAtlasDoor {
  door: AtlasDoor;
  leadsTo: AtlasDoor;
  isUnknown?: boolean;
}

interface AtlasSpot {
  room: number;
  x: number;
  y: number;
  floor: 0 | 1;
}

interface AtlasMoves {
  doors?: readonly MovedAtlasDoor[];
  spots?: Readonly<Record<string, AtlasSpot>>;
}

type AtlasPlaces = Readonly<Record<AtlasPlaceId, AtlasPlaceRecord>>;

type AtlasChecks = Readonly<Record<string, AtlasCheckRecord>>;

type WayTarget = Pick<AtlasWay, 'to' | 'land' | 'needs'>;

interface MovedPassage {
  moved: MovedAtlasDoor;
  into: WayTarget | null;
  back: WayTarget | null;
  doorstep: AtlasSpots;
}

export type { AtlasChecks, AtlasDoor, AtlasMoves, AtlasPlaces, AtlasSpot, MovedAtlasDoor, MovedPassage };
