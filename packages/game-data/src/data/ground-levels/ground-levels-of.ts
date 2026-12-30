/* @layer shared-game-data @kind logic */
import { GROUND_LEVEL_FILES } from './ground-levels.constants';
import type { GroundLevels } from './ground-levels.type';
import { readGroundLevels } from './read-ground-levels';

const groundLevelsOf = (area: number): GroundLevels | null => {
  const entry = Object.values(GROUND_LEVEL_FILES)[0]?.areas[area];
  return entry ? readGroundLevels(entry) : null;
};

export { groundLevelsOf };
