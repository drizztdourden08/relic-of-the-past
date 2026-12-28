/* @layer shared-storage @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import type { GamePalettes } from '../check/sprite-check.type';

type SheetSource = {
  target: SpriteTargetRecord;
  replacement: SpriteReplacement;
  sheets: Record<string, Uint8Array>;
  gamePalettes: GamePalettes;
};

type SheetDrawing = {
  target: SpriteTargetRecord;
  cells: Record<string, Uint8Array>;
  colorsOf: (palette: string) => readonly string[] | null;
};

type DrawnSheet = { cells: string[]; sheet: Uint8Array };

export type { DrawnSheet, SheetDrawing, SheetSource };
