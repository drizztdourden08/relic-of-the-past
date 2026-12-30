/* @layer bridge-wasm @kind types */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import type { GroundBase, LightScene, SceneDraft, SceneLamp } from '../height-scene';
import type { FoundObject } from '../object-finding';

interface TileBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface PatchInput {
  project: ShadowCastingProject;
  screen: ScreenShadowData;
  scene: LightScene;
  area: AreaPixels;
  changed: readonly number[];
}

interface ScenePatch {
  scene: LightScene;
  box: TileBox;
}

interface PatchPlan {
  inner: TileBox;
  crop: TileBox;
  objects: FoundObject[];
}

interface DrawnPart {
  scene: LightScene;
  draft: SceneDraft;
  base: GroundBase;
}

interface LightsBefore {
  objects: readonly FoundObject[];
  lamps: readonly SceneLamp[];
  scene: LightScene;
}

interface LightsNow {
  screen: ScreenShadowData;
  area: AreaPixels;
  objects: FoundObject[];
}

interface PatchedLights {
  raw: readonly SceneLamp[];
  lamps: SceneLamp[];
  panes: LightScene['panes'];
}

type Values = Float32Array | Uint8Array | Uint8ClampedArray | Uint32Array;

export type { DrawnPart, LightsBefore, LightsNow, PatchedLights, PatchInput, PatchPlan, ScenePatch, TileBox, Values };
