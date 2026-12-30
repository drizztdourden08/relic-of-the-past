/* @layer renderer-stores @kind types */
import type { BirdLandings, WorldMapSide } from '@rotp/game-core';

interface MapSpot { x: number; y: number }

interface WorldMapState {
  look: MapSpot | null;
  cursor: MapSpot | null;
  side: WorldMapSide | null;
  here: WorldMapSide;
  landing: number | null;
  landings: BirdLandings;
  lookAt: (look: MapSpot) => void;
  steerTo: (cursor: MapSpot) => void;
  dropCursor: () => void;
  standIn: (here: WorldMapSide) => void;
  showSide: (side: WorldMapSide | null) => void;
  askLanding: (landings: BirdLandings, here: WorldMapSide) => void;
  chooseLanding: (landing: number | null, side?: WorldMapSide | null) => void;
  reset: () => void;
}

type AskedLanding = Pick<WorldMapState, 'landing' | 'landings' | 'side' | 'here' | 'look' | 'cursor'>;

export type { AskedLanding, WorldMapState };
