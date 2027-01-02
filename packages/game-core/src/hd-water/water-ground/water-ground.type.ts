/* @layer bridge-wasm @kind types */
type WaterPlane = 'ground' | 'veil';

interface WaterLooks {
  colors: readonly (readonly [color: number, kind: 'dark' | 'deep' | 'foam' | 'shallow'])[];
  tones: readonly number[];
}

interface WaterKinds {
  classes: Uint8Array;
  tones: readonly number[];
}

interface FallFoot {
  left: number;
  right: number;
  y: number;
  isJet: boolean;
}

interface WaterPart {
  area: number;
  left: number;
  top: number;
  width: number;
  height: number;
  kinds: WaterKinds;
  palette: Uint16Array;
}

interface WaterGround {
  parts?: readonly WaterPart[];
  cols: number;
  rows: number;
  words: Uint16Array;
  atlas: Uint8Array;
  natures: Uint8Array;
  open: Uint8Array;
  kinds: WaterKinds;
  depths: Uint8Array;
  solid: Uint8Array;
  heights: Uint8Array | null;
  things: Uint8Array;
  feet: readonly FallFoot[];
  plane: WaterPlane;
  isRoom: boolean;
  flow: readonly [x: number, y: number];
}

type CellFacts = Pick<WaterGround, 'depths' | 'solid' | 'heights' | 'natures' | 'things' | 'feet'>;
type FallGround = Pick<WaterGround, 'words' | 'natures' | 'cols' | 'depths'>;

interface WaterPlace {
  isRoom: boolean;
  ground: WaterGround;
  home: readonly [x: number, y: number];
}

export type { CellFacts, FallFoot, FallGround, WaterGround, WaterKinds, WaterLooks, WaterPart, WaterPlace, WaterPlane };
