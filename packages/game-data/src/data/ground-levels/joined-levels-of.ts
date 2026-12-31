/* @layer shared-game-data @kind logic */
import { AREA_LIFTS } from './area-lifts.constants';
import { groundLevelsOf } from './ground-levels-of';
import { groundNowOf } from './ground-now-of';
import type { GroundLevels } from './ground-levels.type';

const joinedLevelsOf = (area: number, attributes?: Uint8Array): GroundLevels | null => {
  const known = attributes ? groundNowOf(area, attributes) : groundLevelsOf(area), lift = AREA_LIFTS[area] ?? 0;
  return known && lift !== 0 ? { ...known, cells: known.cells.map((cell) => (typeof cell === 'number' ? cell + lift : cell)) } : known;
};

export { joinedLevelsOf };
