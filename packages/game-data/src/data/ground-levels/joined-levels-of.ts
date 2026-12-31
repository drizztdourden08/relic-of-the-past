/* @layer shared-game-data @kind logic */
import { groundLevelsOf } from './ground-levels-of';
import { GROUND_MOVE_FILES } from './ground-levels.constants';
import type { GroundLevels } from './ground-levels.type';
import { readGroundLevels } from './read-ground-levels';

const joinedLevelsOf = (area: number): GroundLevels | null => {
  const known = groundLevelsOf(area), entry = Object.values(GROUND_MOVE_FILES)[0]?.areas[area];
  if (!known || !entry) return known;
  const { cells } = readGroundLevels<number>(entry);
  return { ...known, cells: known.cells.map((cell, at) => (typeof cell === 'number' ? cell + (cells[at] ?? 0) : cell)) };
};

export { joinedLevelsOf };
