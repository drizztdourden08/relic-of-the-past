/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject } from '../../shadow-casting-types';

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
  shelter: Shelter;
}

interface Crowns {
  cols: number;
  rows: number;
  size: readonly [width: number, height: number];
  home: readonly [x: number, y: number];
  cover: Uint8Array;
  treetops: Uint8Array;
}

type InSteps<T> = () => T | null;

interface Growing<T> {
  area: number;
  next: InSteps<T> | null;
  found: T | null;
  sinceLook: number;
}

interface Woods {
  setProject: (project: ShadowCastingProject | null) => void;
  standing: (area: number, time: number) => Standing | null;
  crowns: (area: number, time: number) => Crowns | null;
}

interface WoodsInputs {
  textures: Record<string, WebGLTexture>;
  land: readonly number[];
}

interface WoodsTextures {
  crowns: (crowns: Crowns | null) => WoodsInputs;
  standing: (standing: Standing) => WoodsInputs;
  dispose: () => void;
}

export type { Crowns, Growing, InSteps, Shelter, Standing, Woods, WoodsTextures };
