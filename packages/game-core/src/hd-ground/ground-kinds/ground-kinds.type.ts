/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { GroundParts, Pairs, SurfaceMap } from '../ground-surfaces';

type TileSort = 'cut' | 'tall' | 'soil' | 'bush' | 'plain';

type InkCount = (...inks: number[]) => number;

interface TileFill {
  all: number;
  grass: number;
  hasDry: boolean;
}

interface PaletteFacts {
  hasDry: boolean;
  isDry: Uint8Array;
  isGrass: Uint8Array;
  isShade: Uint8Array;
}

interface TileLook {
  hash: number;
  surface: number;
  marks: Uint8Array | null;
  entries: Uint8Array;
  clean: Uint8Array;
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
  hasSpikes: boolean;
  wallInks: Uint8Array;
  surface: SurfaceMap;
}

interface CorrectedPictures {
  places: readonly (readonly [cell: number, picture: number])[];
  pictureOf: (picture: number) => Uint8Array;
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

interface LookRules {
  facts: PaletteFacts;
  palette: Uint16Array;
  pairs: Pairs;
  parts: GroundParts;
}

interface LooksWanted extends Pick<LookRules, 'pairs' | 'parts'> {
  hasDry: boolean | null;
}

interface Looks {
  looks: TileLook[];
  facts: PaletteFacts;
}

interface SurfaceWanted extends Looks, Pick<LookRules, 'pairs' | 'parts'> {
  pixels: number;
  known: SurfaceMap | undefined;
}

type KindsStep = () => boolean;

export type { CellBox, CorrectedPictures, GroundKinds, InkCount, KindsAround, KindsDraft, KindsStep, LookRules, Looks, LooksWanted, PaletteFacts, Spread, SpreadRules, SurfaceWanted, TileFill, TileLook, TileSort };
