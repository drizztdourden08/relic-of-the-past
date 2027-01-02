/* @layer bridge-wasm @kind types */
import type { LightScene } from '../../shadow-casting/height-scene';
import type { FoundObject } from '../../shadow-casting/object-finding';

type CoverKind = 'snow' | 'ash';

interface SnowLand {
  area: number;
  cover: CoverKind;
  width: number;
  height: number;
  hold: Float32Array;
  look: Uint8Array;
  isBare?: boolean;
}

interface LandFacts {
  cover: CoverKind;
  isSpecial: boolean;
  home: readonly [x: number, y: number];
  width: number;
  height: number;
  cols: number;
  scene: LightScene;
  kinds: Uint8Array;
  entries: Uint8Array;
  palette: Uint16Array;
  attributes: Uint8Array;
  light: Float32Array;
  air: Uint8Array;
  found: readonly FoundObject[];
}

interface TileFacts {
  isHole: Uint8Array;
  isFloor: Uint8Array;
  isByWater: Uint8Array;
  isWoods: Uint8Array;
}

interface SnowDraft extends LandFacts {
  tiles: TileFacts;
  sorts: Uint8Array;
  shares: Float32Array;
  isCap: Uint8Array;
  isTrimmed: Uint8Array;
  isGap: Uint8Array;
  soils: Uint8Array;
  edges: Uint8Array;
  walls: Uint8Array;
  roads: Uint8Array;
  own: Float32Array;
  veils: Float32Array;
}

interface SteadyLeans {
  across: Float32Array;
  down: Float32Array;
}

interface CellPlace {
  cell: number;
  x: number;
  y: number;
  worldX: number;
  worldY: number;
}

type SizedLand = Pick<LandFacts, 'width' | 'cols' | 'home'>;

interface Facing {
  down: number;
  up: number;
  rise: number;
}

export type { CellPlace, CoverKind, Facing, LandFacts, SizedLand, SnowDraft, SnowLand, SteadyLeans, TileFacts };
