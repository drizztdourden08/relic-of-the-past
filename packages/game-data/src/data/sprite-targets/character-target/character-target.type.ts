/* @layer shared-game @kind types */
import type { SpriteTargetRecord } from '../types';

type CharacterCells =
  | { from: 'sheet'; sheet: number; palette: string; tiles: readonly number[] }
  | { from: 'streamed'; sheet: number; high?: true; playerHasIt?: true; palette: string; tiles: readonly number[] }
  | { from: 'common'; palette: string; tiles: readonly number[] };

type CharacterFlip = 'x' | 'y' | 'xy';

type CharacterPart = readonly [cell: string, x: number, y: number, size: 8 | 16, flip?: CharacterFlip];

type CharacterStep = readonly [pose: number, frames: number];

type CharacterTargetSpec = Omit<SpriteTargetRecord, 'cells' | 'poses' | 'animations' | 'item'> & {
  cells: readonly CharacterCells[];
  poses: ReadonlyArray<readonly CharacterPart[]>;
  animations: ReadonlyArray<readonly CharacterStep[]>;
};

export type { CharacterCells, CharacterFlip, CharacterPart, CharacterStep, CharacterTargetSpec };
