/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';

type TileSort = 'cut' | 'tall' | 'soil' | 'bush' | 'plain';

type InkCount = (...inks: number[]) => number;

interface PaletteFacts {
  isGrass: Uint8Array;
  isShade: Uint8Array;
}

interface TileLook {
  hash: number;
  entries: Uint8Array;
  kinds: Uint8Array;
  asPebble: Uint8Array | null;
  isSoil: boolean;
  isOpen: boolean;
  isMeadow: boolean;
}

interface GroundKinds {
  width: number;
  height: number;
  kinds: Uint8Array;
  entries: Uint8Array;
  clean: Uint8Array;
}

interface CellBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface KindsAround {
  ground: GroundKinds;
  box: CellBox;
}

interface KindsDraft extends GroundKinds {
  around: KindsAround | null;
  cols: number;
  rows: number;
  looks: readonly TileLook[];
  tiles: AreaTiles;
}

interface SpreadRules {
  draft: KindsDraft;
  joins: Uint8Array;
  isWide: boolean;
}

interface Spread {
  reached: Uint8Array;
  add: (at: number) => void;
  goOn: (budget: number) => boolean;
  pieceFrom: (start: number) => Int32Array;
}

type KindsStep = () => boolean;

export type { CellBox, GroundKinds, InkCount, KindsAround, KindsDraft, KindsStep, PaletteFacts, Spread, SpreadRules, TileLook, TileSort };
