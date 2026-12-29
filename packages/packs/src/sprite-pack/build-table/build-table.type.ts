/* @layer shared-storage @kind types */
import type {
  SpriteTable, SpriteTableCast, SpriteTableCell, SpriteTablePalette, SpriteTablePlace, SpriteTableStreamed,
} from '@rotp/game-core';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteCredit } from '@rotp/hub-contracts';
import type { CheckedCell, GameCells, GamePalettes, SpriteRefusal } from '../check/sprite-check.type';
import type { SpritePackContent } from '../sprite-pack.type';
import type { ItemArt } from './items/item-art.type';

type OrderedSpritePack = { packId: string; content: SpritePackContent };

type PlaceOfScreen = (screen: string) => SpriteTablePlace | null;

type SpriteTableInput = {
  packs: readonly OrderedSpritePack[];
  targets: readonly SpriteTargetRecord[];
  gamePalettes: GamePalettes;
  gameCells: GameCells;
  placeOf?: PlaceOfScreen;
  draft?: boolean;
};

type TableSprite = { target: string; packId: string; credit: SpriteCredit };

type BuiltSpriteTable = { table: SpriteTable; used: TableSprite[]; items: ItemArt[]; refusals: SpriteRefusal[] };

type Slot = Pick<SpriteTableCast, 'kind' | 'id' | 'target'>;

type SpriteRowsInput = { shown: readonly CheckedCell[]; gameCells: GameCells; target: number };

type SpriteRows = { cells: SpriteTableCell[]; streamed: SpriteTableStreamed[]; palettes: SpriteTablePalette[] };

type CellArt = { pixels: Uint8Array; game: Uint8Array | null; target: number };

type CellRows = Pick<SpriteRows, 'cells' | 'streamed'>;

type TableSlot = Pick<SpriteTableCell, 'sheet' | 'tile'>;

export type {
  BuiltSpriteTable, CellArt, CellRows, OrderedSpritePack, PlaceOfScreen, Slot, SpriteRows, SpriteRowsInput, SpriteTableInput, TableSlot, TableSprite,
};
