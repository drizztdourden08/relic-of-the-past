/* @layer shared-storage @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteCredit, SpriteReplacement } from '@rotp/hub-contracts';
import type { SpritePackContent } from '../sprite-pack.type';

type SpriteRefusalReason =
  | 'unknown-target'
  | 'repeated-target'
  | 'unknown-cell'
  | 'unknown-palette'
  | 'wrong-size'
  | 'bad-picture'
  | 'too-many-colours'
  | 'no-palette'
  | 'missing-pose';

type SpriteRefusal = { packId: string; target: string; reason: SpriteRefusalReason; detail: string; text: string };

type GamePalettes = (target: string, palette: string) => readonly string[] | null;

type GameCells = (target: string, cell: string) => Uint8Array | null;

type CheckedCell = { id: string; pixels: Uint8Array };

type CheckedSprite = {
  packId: string;
  target: SpriteTargetRecord;
  replacement: SpriteReplacement;
  cells: CheckedCell[];
  credit: SpriteCredit;
};

type SpriteCheckInput = {
  packId: string;
  content: SpritePackContent;
  targets: readonly SpriteTargetRecord[];
  gamePalettes: GamePalettes;
  draft?: boolean;
};

type SpritePackCheck = { sprites: CheckedSprite[]; refusals: SpriteRefusal[] };

export type {
  CheckedCell, CheckedSprite, GameCells, GamePalettes, SpriteCheckInput, SpritePackCheck, SpriteRefusal, SpriteRefusalReason,
};
