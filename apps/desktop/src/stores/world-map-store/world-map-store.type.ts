/* @layer renderer-stores @kind types */
interface MapSpot { x: number; y: number }

interface WorldMapState {
  look: MapSpot | null;
  lookAt: (look: MapSpot | null) => void;
}

export type { MapSpot, WorldMapState };
