/* @layer shared-game-data @kind logic */
import { LEVEL_LETTERS, LEVEL_RUN } from './ground-levels.constants';
import type { GroundCell, GroundLevelEntry, GroundLevels } from './ground-levels.type';

const levelNumber = (letters: string): number =>
  [...letters].reduce((sum, letter) => sum * LEVEL_LETTERS.length + LEVEL_LETTERS.indexOf(letter), 0);

const readGroundLevels = ({ size, base, levels, cells }: GroundLevelEntry): GroundLevels => {
  const out = new Array<GroundCell>(size * size).fill(null);
  let at = 0;
  for (const [, letters = '', count = ''] of cells.matchAll(LEVEL_RUN)) {
    const end = at + Number(count);
    out.fill(levels[levelNumber(letters)] ?? null, at, end);
    at = end;
  }
  return { size, base, cells: out };
};

export { readGroundLevels };
