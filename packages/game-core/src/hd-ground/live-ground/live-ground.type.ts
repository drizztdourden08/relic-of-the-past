/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../hd-water/live-water/live-water.type';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { GroundParts } from '../ground-surfaces';
import type { GroundPlace } from '../ground-bake';
import type { GroundKinds } from '../ground-kinds';
import type { GroundScene } from '../ground-renderer';

interface GroundAhead {
  area: number;
  tiles: () => AreaTiles | null;
}

interface GroundLook {
  core: CoreLightFrame;
  colors: CoreColors;
  ahead: GroundAhead | null;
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

interface LiveGround {
  follow: (look: GroundLook) => GroundScene | null;
  rest: () => void;
}

export type { ComingGround, GroundAhead, GroundLook, KnownGround, LiveGround, TileMark };
