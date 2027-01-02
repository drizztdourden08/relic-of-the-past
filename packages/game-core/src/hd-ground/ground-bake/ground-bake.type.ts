/* @layer bridge-wasm @kind types */
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';
import type { CellBox, GroundKinds } from '../ground-kinds';
import type { GroundParts } from '../ground-surfaces';

type PixelBox = readonly [x: number, y: number, width: number, height: number];

type PassName = 'sort' | 'field' | 'land' | 'flat' | 'tuft' | 'high' | 'foot' | 'close' | 'sand' | 'stone' | 'shore' | 'floor' | 'calm' | 'bend' | 'settle' | 'tone' | 'joinFirst' | 'joinLast' | 'cliff' | 'roomWall';
type LayerName = 'kind' | 'field' | 'land' | 'close' | 'rock' | 'bent' | 'baked' | 'under';
type GroundPasses = Record<PassName, GlPass>;

interface BakeRule {
  pass: PassName;
  to: LayerName;
  reads: readonly LayerName[];
  part?: keyof GroundParts;
  isAside?: boolean;
  writes?: string;
}

interface GroundBake {
  width: number;
  height: number;
  kinds: WebGLTexture;
  entries: WebGLTexture;
  clean: WebGLTexture;
  wallInks: WebGLTexture;
  surface: WebGLTexture;
  hasSand: boolean;
  isRoom: boolean;
  hasSpikes: boolean;
  parts: GroundParts;
  layers: Record<LayerName, Layer>;
}

interface BakeWork {
  gl: WebGL2RenderingContext;
  passes: GroundPasses;
  bake: GroundBake;
  home: readonly [x: number, y: number];
}

interface GroundPlace {
  key: number;
  home: readonly [x: number, y: number];
  ground: GroundKinds;
  version: number;
  changed: CellBox | null;
}

interface KeptBake {
  ground: GroundKinds;
  version: number;
  bake: GroundBake;
  goOn: (() => boolean) | null;
}

interface BakeKeeper {
  prepare: (places: readonly GroundPlace[], isUnseen: boolean) => void;
  shown: (place: GroundPlace) => Pick<KeptBake, 'ground' | 'bake'> | null;
  dispose: () => void;
}

export type { BakeKeeper, BakeRule, BakeWork, GroundBake, GroundPasses, GroundPlace, KeptBake, LayerName, PassName, PixelBox };
