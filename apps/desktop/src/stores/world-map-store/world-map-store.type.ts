/* @layer renderer-stores @kind types */
import type { WorldMapSide } from '@rotp/game-core';

interface MapSpot { x: number; y: number }

interface WorldMapState {
  look: MapSpot | null;
  cursor: MapSpot | null;
  side: WorldMapSide | null;
  lookAt: (look: MapSpot) => void;
  steerTo: (cursor: MapSpot) => void;
  dropCursor: () => void;
  showSide: (side: WorldMapSide | null) => void;
  reset: () => void;
}

export type { WorldMapState };
