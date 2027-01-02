/* @layer shared-game-data @kind logic */
import { AREA_LIFTS } from './area-lifts.constants';
import { groundLevelsOf } from './ground-levels-of';
import { groundNowOf } from './ground-now-of';
import type { GroundLevels } from './ground-levels.type';
import { withBorderCells } from './with-border-cells';

const joinedLevelsOf = (area: number, attributes?: Uint8Array): GroundLevels | null => {
  const known = attributes ? groundNowOf(area, attributes) : groundLevelsOf(area), lift = AREA_LIFTS[area] ?? 0;
  if (!known) return null;
  const { size, base, cells } = withBorderCells(known, area);
  return { size, base, cells: lift === 0 ? cells : cells.map((cell) => (typeof cell === 'number' ? cell + lift : cell)) };
};

export { joinedLevelsOf };
