/* @layer bridge-wasm @kind types */
import type { ScreenShadowData, ShadowCastingProject, ShadowObject } from '../../shadow-casting-types';
import type { AreaTiles } from '../../shadow-casting/area-tiles';

type LandClass = 'none' | 'crown' | 'shrub' | 'bush' | 'hedge' | 'grass' | 'standing';

interface SeasonLand {
  area: number;
  width: number;
  height: number;
  marks: Uint8Array;
}

interface LandDraft {
  home: readonly [x: number, y: number];
  width: number;
  height: number;
  entries: Uint8Array;
  marks: Uint8Array;
}

interface SeasonOrder {
  area: number;
  tiles: AreaTiles;
  objects: readonly ShadowObject[];
  screen: ScreenShadowData;
}

interface SeasonWish {
  area: number;
  tiles: AreaTiles;
  project: ShadowCastingProject;
}

interface KnownSeasonLand {
  land: SeasonLand;
  words: Uint16Array;
  pictures: Uint16Array;
  project: ShadowCastingProject;
}

type SeasonLandMaker = (order: SeasonOrder) => Promise<SeasonLand>;

interface SeasonLands {
  of: (wish: SeasonWish) => SeasonLand | null;
  find: (area: number) => SeasonLand | null;
  keep: (areas: readonly number[]) => void;
  isWorking: () => boolean;
  clear: () => void;
}

export type { KnownSeasonLand, LandClass, LandDraft, SeasonLand, SeasonLandMaker, SeasonLands, SeasonOrder, SeasonWish };
