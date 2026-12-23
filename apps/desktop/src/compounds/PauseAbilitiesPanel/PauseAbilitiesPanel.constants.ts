/* @layer renderer-hud @kind constants */
import { GLYPH_SIZE } from '../../composites/PauseText';
import type { PauseAbilityId } from './PauseAbilitiesPanel.type';

const INNER_COLS = 17;
const INNER_ROWS = 7;

const GRID_COLS = 16.7;
const GRID_COLUMNS = 3;
const CELL_FIT = Math.floor((GRID_COLS / GRID_COLUMNS) * GLYPH_SIZE);
const HEADING_INSET = 2;

const LEVELLED_ABILITY: PauseAbilityId = 'lift';

const ABILITY_GRID: readonly { id: PauseAbilityId; label: string; bit: number }[] = [
  { id: 'lift', label: 'LIFT', bit: 7 },
  { id: 'read', label: 'READ', bit: 6 },
  { id: 'talk', label: 'TALK', bit: 5 },
  { id: 'pull', label: 'PULL', bit: 3 },
  { id: 'run', label: 'RUN', bit: 2 },
  { id: 'swim', label: 'SWIM', bit: 1 },
];

export { ABILITY_GRID, CELL_FIT, GRID_COLS, GRID_COLUMNS, HEADING_INSET, INNER_COLS, INNER_ROWS, LEVELLED_ABILITY };
