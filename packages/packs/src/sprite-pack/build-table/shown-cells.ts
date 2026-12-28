/* @layer shared-storage @kind logic */
import type { CheckedCell, CheckedSprite, GameCells } from '../check/sprite-check.type';

const shownCells = ({ target, cells, replacement }: CheckedSprite, gameCells: GameCells): CheckedCell[] => {
  const drawn = new Map(cells.map(({ id, pixels }) => [id, pixels]));
  return target.cells.flatMap(({ id, palette }) => {
    const pixels = drawn.get(id) ?? (replacement.palettes[palette] ? gameCells(target.id, id) : null);
    return pixels ? [{ id, pixels }] : [];
  });
};

export { shownCells };
