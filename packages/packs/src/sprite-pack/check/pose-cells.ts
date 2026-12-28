/* @layer shared-storage @kind logic */
import type { PosePart, SpriteTargetRecord, TargetCell } from '@rotp/game-data';
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';

const BIG_PART = 16;

const BIG_STEPS: readonly number[] = [0, 1, SPRITE_SHEET_COLUMNS, SPRITE_SHEET_COLUMNS + 1];

const groupOf = ({ source }: TargetCell): string => JSON.stringify({ ...source, tile: 0 });

const cellsOfPart = (target: SpriteTargetRecord, part: PosePart): string[] => {
  const base = target.cells.find((cell) => cell.id === part.cell);
  if (!base) return [];
  if (part.size !== BIG_PART) return [base.id];
  return target.cells
    .filter((cell) => groupOf(cell) === groupOf(base) && BIG_STEPS.includes(cell.source.tile - base.source.tile))
    .map((cell) => cell.id);
};

const poseCells = (target: SpriteTargetRecord, parts: readonly PosePart[]): string[] =>
  [...new Set(parts.flatMap((part) => cellsOfPart(target, part)))];

export { poseCells };
