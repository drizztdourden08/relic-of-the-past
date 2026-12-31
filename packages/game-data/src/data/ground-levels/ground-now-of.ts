/* @layer shared-game-data @kind logic */
import { GROUND_LEVEL_FILES, OPEN_GROUND, SHARE_OPEN } from './ground-levels.constants';
import { groundLevelsOf } from './ground-levels-of';
import type { GroundCell, GroundLevels } from './ground-levels.type';
import { readGroundLevels } from './read-ground-levels';

const isChanged = (drawn: GroundLevels, changed: GroundLevels, attributes: Uint8Array): boolean => {
  const cells = [...changed.cells.keys()].filter((cell) => drawn.cells[cell] === 'cliff' && typeof changed.cells[cell] === 'number');
  return cells.filter((cell) => OPEN_GROUND.has(attributes[cell] ?? 0xff)).length > cells.length * SHARE_OPEN;
};

const groundNowOf = (area: number, attributes: Uint8Array): GroundLevels | null => {
  const drawn = groundLevelsOf(area), entry = Object.values(GROUND_LEVEL_FILES)[0]?.changed[area];
  if (!drawn || !entry || attributes.length !== drawn.cells.length) return drawn;
  const changed = readGroundLevels<GroundCell>(entry);
  return isChanged(drawn, changed, attributes) ? changed : drawn;
};

export { groundNowOf };
