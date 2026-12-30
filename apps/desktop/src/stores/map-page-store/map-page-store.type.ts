/* @layer renderer-stores @kind types */
interface MapSpot { x: number; y: number }

interface MapPageState {
  floor: number | null;
  room: number | null;
  centre: number | null;
  look: MapSpot | null;
  zoom: number;
  shown: { floor: number; floors: readonly number[] };
  showFloor: (floor: number | null) => void;
  pointAt: (room: number, follows: boolean) => void;
  lookFrom: (look: MapSpot) => void;
  noteShown: (shown: MapPageState['shown']) => void;
  zoomTo: (zoom: number) => void;
  reset: () => void;
}

export type { MapPageState, MapSpot };
