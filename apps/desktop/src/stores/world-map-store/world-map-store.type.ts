/* @layer renderer-stores @kind types */
import type { WorldMapSide } from '@rotp/game-core';

interface MapSpot { x: number; y: number }

interface WorldMapState {
  look: MapSpot | null;
  cursor: MapSpot | null;
  side: WorldMapSide | null;
  here: WorldMapSide;
  landing: number | null;
  lookAt: (look: MapSpot) => void;
  steerTo: (cursor: MapSpot) => void;
  dropCursor: () => void;
  standIn: (here: WorldMapSide) => void;
  showSide: (side: WorldMapSide | null) => void;
  chooseLanding: (landing: number | null) => void;
  reset: () => void;
}

export type { WorldMapState };
