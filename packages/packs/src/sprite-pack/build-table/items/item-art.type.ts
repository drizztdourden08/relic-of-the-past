/* @layer shared-storage @kind types */
import type { GameCells, GamePalettes } from '../../check/sprite-check.type';

type ItemArt = { files: string[]; pixels: Uint8Array; colors: readonly string[] };

type ItemArtInput = { gameCells: GameCells; gamePalettes: GamePalettes };

export type { ItemArt, ItemArtInput };
