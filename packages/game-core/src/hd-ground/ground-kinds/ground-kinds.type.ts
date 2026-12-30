/* @layer bridge-wasm @kind types */
import type { GroundParts, Pairs, SurfaceMap } from '../ground-surfaces';

type TileSort = 'tall' | 'soil' | 'bush' | 'plain';

interface PaletteFacts {
  hasDry: boolean;
  isDry: Uint8Array;
  isGrass: Uint8Array;
  isShade: Uint8Array;
}

interface TileLook {
  surface: number;
  marks: Uint8Array | null;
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
  surface: SurfaceMap;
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
  facts: PaletteFacts;
  palette: Uint16Array;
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

interface LookRules {
  facts: PaletteFacts;
  palette: Uint16Array;
  pairs: Pairs;
  parts: GroundParts;
}

type KindsStep = () => boolean;

export type { CellBox, GroundKinds, KindsAround, KindsDraft, KindsStep, LookRules, PaletteFacts, Spread, SpreadRules, TileLook, TileSort };
