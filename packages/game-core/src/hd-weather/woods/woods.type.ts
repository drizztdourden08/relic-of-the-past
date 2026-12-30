/* @layer bridge-wasm @kind types */
import type { AreaPixels } from '../../shadow-casting/area-tiles';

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
  colors: Uint8ClampedArray<ArrayBuffer>;
  shelter: Shelter;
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
  standing: (area: number, time: number) => Standing | null;
}

interface WoodsTextures {
  standing: (standing: Standing) => { textures: Record<string, WebGLTexture>; land: readonly number[] };
  dispose: () => void;
}

export type { Growing, InSteps, Shelter, Standing, StandingDraft, Woods, WoodsTextures };
