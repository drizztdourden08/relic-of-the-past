/* @layer bridge-wasm @kind types */
type RibbonLook = 'pixels' | 'soft';

type RibbonColour = 'gold' | 'green' | 'blue' | 'violet';

type RibbonRgb = readonly [red: number, green: number, blue: number];

interface RibbonPoint {
  x: number;
  y: number;
}

interface RibbonWhirl extends RibbonPoint {
  isQuiet: boolean;
}

interface RibbonMesh {
  vertices: Float32Array;
  indices: Uint16Array;
  total: number;
  along: (point: RibbonPoint) => number;
  beside: (point: RibbonPoint) => number;
}

interface RibbonWay {
  mesh: RibbonMesh;
  from: number;
  grown: number;
  fade: number;
}

interface RibbonCover {
  side: number;
  origin: RibbonPoint;
  bytes: Uint8Array;
}

interface RibbonLayers {
  data: Uint8Array;
  width: number;
  height: number;
}

interface RibbonBlownUp {
  grain: number;
  trail: -1 | 1;
}

interface RibbonFrame {
  view: { left: number; top: number; width: number; height: number };
  black: { left: number; top: number; right: number; bottom: number };
  ways: readonly RibbonWay[];
  hudAt: RibbonPoint;
  seconds: number;
  colours: readonly [deep: RibbonRgb, pale: RibbonRgb];
  strength: number;
  light: number;
  moves: boolean;
  blownUp?: RibbonBlownUp;
}

interface RibbonRenderer {
  setCover: (cover: RibbonCover | null) => void;
  setHud: (mask: Uint8Array) => void;
  setLayers: (layers: RibbonLayers | null) => void;
  draw: (frame: RibbonFrame) => void;
  dispose: () => void;
}

export type {
  RibbonColour, RibbonCover, RibbonFrame, RibbonLook, RibbonMesh, RibbonPoint, RibbonRenderer, RibbonRgb, RibbonWay, RibbonWhirl,
};
