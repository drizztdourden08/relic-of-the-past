/* @layer bridge-wasm @kind types */
interface Spot {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ViewSize {
  width: number;
  height: number;
}

interface WorldPoint {
  x: number;
  y: number;
}

interface FlightLand {
  spots: readonly Spot[];
  view: ViewSize;
  largest: ViewSize;
}

interface ScaleField {
  land: FlightLand;
  scales: Float32Array;
  rooms: Float32Array;
}

interface FlightEnd {
  player: WorldPoint;
  camera: WorldPoint;
}

interface FlightTree {
  field: ScaleField;
  target: FlightEnd;
  costs: Float64Array;
  next: Int32Array;
}

interface FlightWay {
  points: readonly WorldPoint[];
  starts: number;
  lands: number;
}

interface FlightFrame {
  camera: WorldPoint;
  scale: number;
  player: WorldPoint;
  rise: number;
  cloud: number;
}

export type { FlightEnd, FlightFrame, FlightLand, FlightTree, FlightWay, ScaleField, Spot, ViewSize, WorldPoint };
