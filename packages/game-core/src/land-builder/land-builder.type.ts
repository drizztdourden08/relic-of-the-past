/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject } from '../shadow-casting-types';
import type { AreaTiles } from '../shadow-casting/area-tiles';
import type { BuiltFrom, LightScene } from '../shadow-casting/height-scene';

interface BuiltLand {
  scene: LightScene;
  from: BuiltFrom;
  aboveWater: Uint8Array;
}

interface LandOrder {
  area: number;
  project: ShadowCastingProject;
  tiles: AreaTiles;
}

interface LandWish extends LandOrder {
  isAhead?: boolean;
}

interface KnownLand {
  order: LandOrder;
  built: BuiltLand;
}

type LandMaker = (order: LandOrder) => Promise<BuiltLand | null>;

interface LandBuilder {
  of: (wish: LandWish) => BuiltLand | null;
  renew: (before: LightScene, scene: LightScene, words: Uint16Array) => void;
}

export type { BuiltLand, KnownLand, LandBuilder, LandMaker, LandOrder, LandWish };
