/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoverKind, SnowLand, SnowOrder } from '../snow-land';

interface SnowWish {
  area: number;
  tiles: AreaTiles;
  project: ShadowCastingProject;
  cover: CoverKind;
}

interface KnownSnowLand {
  land: SnowLand;
  words: Uint16Array;
  pictures: Uint16Array;
  project: ShadowCastingProject;
}

type SnowLandMaker = (order: SnowOrder) => Promise<SnowLand>;

interface SnowLands {
  look: (wish: SnowWish) => void;
  find: (area: number, cover: CoverKind) => SnowLand | null;
  keep: (areas: readonly number[]) => void;
  isWorking: () => boolean;
  clear: () => void;
}

export type { KnownSnowLand, SnowLandMaker, SnowLands, SnowWish };
