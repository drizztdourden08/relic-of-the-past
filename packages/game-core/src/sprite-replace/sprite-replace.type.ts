/* @layer bridge-wasm @kind types */
type CastKind = 'sprite' | 'follower' | 'credits' | 'intro' | 'item' | 'ancilla' | 'person';

type SpriteTablePlace = { indoors: boolean; index: number };

type SpriteTableCast = { kind: CastKind; id: number; target: number; subtype?: number; place?: SpriteTablePlace };

type SpriteTableCell = { target: number; sheet: number; tile: number; pixels: Uint8Array };

type SpriteTableStreamed = { target: number; shown: Uint8Array; pixels: Uint8Array; notInScenes: boolean };

type SpriteTablePalette = { target: number; row: number; followsGame: boolean; colors: number[] };

type SpriteTableIcon = { words: number[]; colors: number[]; cells: Uint8Array[] };

type SpriteTable = {
  casts: SpriteTableCast[];
  cells: SpriteTableCell[];
  streamed: SpriteTableStreamed[];
  palettes: SpriteTablePalette[];
  icons: SpriteTableIcon[];
};

type PersonCells = { number: number; colours: readonly number[]; tiles: readonly { tile: number; pixels: Uint8Array }[] };

type SpriteTableProblem =
  | 'too-many-targets'
  | 'too-many-casts'
  | 'too-many-cells'
  | 'too-many-streamed'
  | 'too-many-palettes'
  | 'too-many-icons'
  | 'bad-cast'
  | 'bad-cell'
  | 'bad-streamed'
  | 'bad-palette'
  | 'bad-icon'
  | 'refused';

type SpriteReplaceProbe = { active: boolean; slots: number; banks: number; dropped: number; loaded: boolean; gateOpen: boolean; iconTiles: number };

export type {
  CastKind, PersonCells, SpriteReplaceProbe, SpriteTable, SpriteTableCast, SpriteTableCell, SpriteTableIcon, SpriteTablePalette, SpriteTablePlace,
  SpriteTableProblem, SpriteTableStreamed,
};
