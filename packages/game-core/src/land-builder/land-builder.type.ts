/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject } from '../shadow-casting-types';
import type { AreaTiles } from '../shadow-casting/area-tiles';
import type { BuiltFrom, LightScene } from '../shadow-casting/height-scene';
import type { WorkerAnswer, WorkerSlip } from '../worker-maker';

interface BuiltLand {
  scene: LightScene;
  from: BuiltFrom;
  aboveWater: Uint8Array;
}

interface LandBeside {
  area: number;
  tiles: AreaTiles;
}

interface LandOrder {
  beside?: readonly LandBeside[];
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

type LandSlip = WorkerSlip<LandOrder>;
type LandAnswer = WorkerAnswer<BuiltLand>;
type Shore = 'bank' | 'cliff' | 'post';

interface LandColumn {
  ownAt: (y: number) => number;
  isWet: (y: number) => boolean;
  isSolid: (y: number) => boolean;
}

type LandMaker = (order: LandOrder) => Promise<BuiltLand | null>;

interface LandBuilder {
  atOnce: () => number;
  of: (wish: LandOrder & { isAhead?: boolean }) => BuiltLand | null;
  before: (order: LandOrder) => { scene: LightScene; words: Uint16Array } | null;
  renew: (before: LightScene, scene: LightScene, words: Uint16Array) => void;
}

export type { BuiltLand, KnownLand, LandAnswer, LandBeside, LandBuilder, LandColumn, LandJob, LandMaker, LandOrder, LandSlip, Shore };
