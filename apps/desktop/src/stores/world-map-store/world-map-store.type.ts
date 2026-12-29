/* @layer renderer-stores @kind types */
interface MapSpot { x: number; y: number }

interface WorldMapState {
  look: MapSpot | null;
  pins: readonly MapSpot[];
  lookAt: (look: MapSpot | null) => void;
  togglePin: (spot: MapSpot, reach: number) => void;
}

export type { MapSpot, WorldMapState };
