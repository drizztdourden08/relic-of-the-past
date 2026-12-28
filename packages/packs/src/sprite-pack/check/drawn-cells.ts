/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord, TargetCell } from '@rotp/game-data';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import { SpriteRefused } from './sprite-refused';

const drawnCells = (target: SpriteTargetRecord, { cells, palettes }: SpriteReplacement): TargetCell[] => {
  const strange = Object.keys(palettes).find((key) => !target.palettes.some((palette) => palette.id === key));
  if (strange !== undefined) throw new SpriteRefused('unknown-palette', strange);
  const repeated = cells.find((id, at) => cells.indexOf(id) !== at);
  if (repeated !== undefined) throw new SpriteRefused('unknown-cell', repeated);
  return cells.map((id) => {
    const cell = target.cells.find((known) => known.id === id);
    if (!cell) throw new SpriteRefused('unknown-cell', id);
    return cell;
  });
};

export { drawnCells };
