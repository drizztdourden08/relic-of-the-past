/* @layer bridge-wasm @kind types */
import type { LandBeside } from '../../land-builder';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { LeafLand } from '../leaf-land';

type LandClass = 'none' | 'crown' | 'shrub' | 'bush' | 'hedge' | 'grass' | 'standing';

interface SeasonLand {
  area: number;
  width: number;
  height: number;
  marks: Uint8Array;
  leaves: LeafLand | null;
  isBare?: boolean;
}

interface LandDraft {
  home: readonly [x: number, y: number];
  width: number;
  height: number;
  entries: Uint8Array;
  marks: Uint8Array;
}

interface SeasonOrder {
  besideCount?: number;
  beside?: readonly LandBeside[];
  area: number;
  tiles: AreaTiles;
  project: ShadowCastingProject;
  hasLeaves?: boolean;
}

interface KnownSeasonLand<Land> {
  land: Land;
  order: SeasonOrder;
  pictures: Uint16Array;
}

type SeasonLandMaker<Land = SeasonLand> = (order: SeasonOrder) => Promise<Land | null>;

interface SeasonLands<Land = SeasonLand> {
  of: (order: SeasonOrder) => Land | null;
  find: (area: number) => Land | null;
  holds: (order: SeasonOrder) => boolean;
  keep: (areas: readonly number[]) => void;
  isWorking: () => boolean;
  isFull: () => boolean;
  isAsked: (area: number) => boolean;
  clear: () => void;
}

export type { KnownSeasonLand, LandClass, LandDraft, SeasonLand, SeasonLandMaker, SeasonLands, SeasonOrder };
