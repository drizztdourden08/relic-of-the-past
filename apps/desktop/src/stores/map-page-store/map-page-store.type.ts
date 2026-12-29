/* @layer renderer-stores @kind types */
interface MapPageState {
  floor: number | null;
  room: number | null;
  zoom: number;
  shown: { floor: number; floors: readonly number[] };
  showFloor: (floor: number | null) => void;
  lookAt: (room: number | null) => void;
  noteShown: (shown: MapPageState['shown']) => void;
  zoomTo: (zoom: number) => void;
  reset: () => void;
}

export type { MapPageState };
