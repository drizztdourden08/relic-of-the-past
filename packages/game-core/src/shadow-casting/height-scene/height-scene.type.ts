/* @layer bridge-wasm @kind types */
import type { ShadowPart } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';

type AreaSize = Pick<AreaPixels, 'cols' | 'rows' | 'width' | 'height'>;

interface SceneLamp {
  x: number;
  y: number;
  height: number;
  radius: number;
  strength: number;
  color: string;
}

interface LightScene {
  width: number;
  height: number;
  surface: Float32Array;
  plan: Float32Array;
  marks: Uint8Array;
  tint: Uint8Array | null;
  lamps: SceneLamp[];
}

interface SceneDraft {
  width: number;
  height: number;
  rise: Float32Array;
  footing: Float32Array;
  normalX: Float32Array;
  normalY: Float32Array;
  plan: Float32Array;
  leaves: Uint8Array;
  planLeaves: Uint8Array;
  tint: Uint8Array | null;
  glow: Uint8Array;
  sky: Uint8Array;
  water: Uint8Array;
}

interface ObjectWork {
  draft: SceneDraft;
  objects: FoundObject[];
  ground: ReadonlySet<number>;
  done: number;
}

type SceneStep = () => SceneStep | LightScene;

interface DrawnObjects {
  draft: SceneDraft;
  lamps: SceneLamp[];
}

interface GroundBase {
  tiles: (number | null)[];
  heights: Float32Array;
  normalX: Float32Array;
  normalY: Float32Array;
}

type ObjectTint = readonly [red: number, green: number, blue: number];

interface PartPlace {
  tint: ObjectTint;
  part: ShadowPart;
  x: number;
  y: number;
  covers: (x: number, y: number) => boolean;
}

interface PixelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface PartColumn {
  x: number;
  top: number;
  bottom: number;
}

interface ColumnProfile {
  back: number;
  depth: number;
  heightAt: (row: number) => number;
}

interface SurfacePoint {
  x: number;
  y: number;
  rise: number;
  footing: number;
  normalX: number;
  normalY: number;
}

export type {
  AreaSize, ColumnProfile, DrawnObjects, GroundBase, LightScene, ObjectTint, ObjectWork, PartColumn, PartPlace, PixelBox, SceneDraft,
  SceneLamp, SceneStep, SurfacePoint,
};
