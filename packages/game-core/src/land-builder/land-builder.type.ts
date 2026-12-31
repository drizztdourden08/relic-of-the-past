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

interface LandJob {
  order: LandOrder;
  pictures: Uint16Array;
}

interface KnownLand extends LandJob {
  built: BuiltLand;
}

interface LandSlip extends Omit<LandOrder, 'project'> {
  id: number;
  project: ShadowCastingProject | null;
}

interface LandAnswer {
  id: number;
  built: BuiltLand | null;
}

type Shore = 'bank' | 'cliff' | 'post';

interface LandColumn {
  ownAt: (y: number) => number;
  isWet: (y: number) => boolean;
  isSolid: (y: number) => boolean;
}

type LandMaker = (order: LandOrder) => Promise<BuiltLand | null>;

interface LandBuilder {
  of: (wish: LandOrder & { isAhead?: boolean }) => BuiltLand | null;
  before: (order: LandOrder) => { scene: LightScene; words: Uint16Array } | null;
  renew: (before: LightScene, scene: LightScene, words: Uint16Array) => void;
}

export type { BuiltLand, KnownLand, LandAnswer, LandBuilder, LandColumn, LandJob, LandMaker, LandOrder, LandSlip, Shore };
