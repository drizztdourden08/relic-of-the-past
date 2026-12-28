/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';

const paletteOfCell = (target: SpriteTargetRecord) => {
  const byCell = new Map(target.cells.map((cell) => [cell.id, cell.palette]));
  const first = target.palettes[0]?.id ?? '';
  return (cell: string): string => byCell.get(cell) ?? first;
};

export { paletteOfCell };
