/* @layer bridge-wasm @kind types */
import type { AreaPixels, AreaTiles } from '../../shadow-casting/area-tiles';

interface Shelter {
  cols: number;
  rows: number;
  cells: Uint8Array;
}

interface Standing {
  width: number;
  height: number;
  home: readonly [x: number, y: number];
  rise: Uint8Array;
  colors: Uint8ClampedArray<ArrayBuffer> | null;
  shelter: Shelter;
}

interface ColoredStanding extends Standing {
  colors: Uint8ClampedArray<ArrayBuffer>;
}

interface GroundLook {
  area: number;
  width: number;
  height: number;
  home: readonly [x: number, y: number];
  ground: Uint8Array;
  colors: Uint8ClampedArray<ArrayBuffer>;
}

type GroundShape = Omit<GroundLook, 'colors'>;

interface WoodsOrder {
  project: null;
  area: number;
  tiles?: AreaTiles;
  isJoined?: boolean;
  own?: GroundShape;
  beside?: readonly GroundShape[];
}

interface WoodsMade {
  look: GroundLook | null;
  standing: Standing | null;
}

interface WoodsWork {
  area: number;
  ground: InSteps<GroundLook> | null;
  standing: InSteps<ColoredStanding> | null;
}

interface StandingDraft {
  pixels: AreaPixels | null;
  open: Uint8Array | null;
  ground: Uint8Array | null;
  rise: Uint8Array | null;
  colors: Uint8ClampedArray<ArrayBuffer> | null;
}

type InSteps<T> = () => T | null;

interface Growing<T> {
  land: string;
  next: InSteps<T> | null;
  found: T | null;
  sinceLook: number;
  looks: number;
}

interface Woods {
  joined: JoinedWoods;
  standing: (area: number, time: number) => Standing | null;
}

interface JoinedWoods {
  follow: (area: number) => Standing | null;
  known: (area: number) => ColoredStanding | null;
  rest: () => void;
}

interface WoodsTextures {
  standing: (standing: Standing) => { textures: Record<string, WebGLTexture>; land: readonly number[] };
  dispose: () => void;
}

export type { ColoredStanding, GroundLook, GroundShape, Growing, InSteps, JoinedWoods, Shelter, Standing, StandingDraft, Woods, WoodsMade, WoodsOrder, WoodsTextures, WoodsWork };
