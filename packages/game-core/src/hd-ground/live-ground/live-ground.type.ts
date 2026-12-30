/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { GroundPlace } from '../ground-bake';
import type { GroundKinds } from '../ground-kinds';
import type { GroundScene } from '../ground-renderer';
import type { GroundParts } from '../ground-surfaces';

interface GroundLook {
  core: CoreLightFrame;
  colors: CoreColors;
  parts: GroundParts;
  left: number;
  top: number;
}

interface TileMark {
  words: Uint16Array;
  inks: string;
}

interface KnownGround {
  place: GroundPlace;
  mark: TileMark;
}

interface ComingGround {
  area: number;
  mark: TileMark;
  next: () => GroundKinds | null;
}

interface GroundStore {
  build: (area: number, tiles: AreaTiles) => void;
  isBuilding: () => boolean;
  find: (area: number) => KnownGround | undefined;
  places: () => GroundPlace[];
  keep: (wanted: readonly number[]) => void;
  goOn: () => void;
  compare: (here: KnownGround, tiles: AreaTiles) => void;
  clear: () => void;
  take: (parts: GroundParts) => void;
}

interface LiveGround {
  follow: (look: GroundLook) => GroundScene | null;
  rest: () => void;
}

export type { ComingGround, GroundLook, GroundStore, KnownGround, LiveGround, TileMark };
