/* @layer bridge-wasm @kind types */
type CastKind = 'sprite' | 'follower' | 'credits' | 'intro' | 'item';

type SpriteTablePlace = { indoors: boolean; index: number };

type SpriteTableCast = { kind: CastKind; id: number; target: number; subtype?: number; place?: SpriteTablePlace };

type SpriteTableCell = { target: number; sheet: number; tile: number; pixels: Uint8Array };

type SpriteTablePalette = { target: number; row: number; followsGame: boolean; colors: number[] };

type SpriteTable = {
  casts: SpriteTableCast[];
  cells: SpriteTableCell[];
  palettes: SpriteTablePalette[];
};

type SpriteTableProblem =
  | 'too-many-targets'
  | 'too-many-casts'
  | 'too-many-cells'
  | 'too-many-palettes'
  | 'bad-cast'
  | 'bad-cell'
  | 'bad-palette'
  | 'refused';

type SpriteReplaceProbe = { active: boolean; slots: number; banks: number; dropped: number; loaded: boolean; gateOpen: boolean };

export type {
  CastKind, SpriteReplaceProbe, SpriteTable, SpriteTableCast, SpriteTableCell, SpriteTablePalette, SpriteTablePlace,
  SpriteTableProblem,
};
