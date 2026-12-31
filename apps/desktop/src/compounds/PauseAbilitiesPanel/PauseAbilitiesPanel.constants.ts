/* @layer renderer-hud @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { GLYPH_SIZE } from '../../composites/PauseText';
import type { PauseAbilityId } from './PauseAbilitiesPanel.type';

const INNER_COLS = 17;
const INNER_ROWS = 7;
const WIDE_COLS = 19;

const GRID_COLS = 16.7;
const GRID_COLUMNS = 3;
const GRID_INSET = 2;
const WORD_GRID_COLS = INNER_COLS - GRID_INSET;
const WORD_GAP = 2;
const WORD_FIT = Math.floor((WORD_GRID_COLS / GRID_COLUMNS) * GLYPH_SIZE) - WORD_GAP;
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

const ABILITY_MESSAGES = {
  lift: 'views-game-layer:pause.ability.lift',
  read: 'views-game-layer:pause.ability.read',
  talk: 'views-game-layer:pause.ability.talk',
  pull: 'views-game-layer:pause.ability.pull',
  run: 'views-game-layer:pause.ability.run',
  swim: 'views-game-layer:pause.ability.swim',
} as const satisfies Record<PauseAbilityId, MessageKey>;

export {
  ABILITY_GRID, ABILITY_MESSAGES, GRID_COLS, GRID_COLUMNS, GRID_INSET, HEADING_INSET, INNER_COLS, INNER_ROWS, LEVELLED_ABILITY,
  WIDE_COLS, WORD_FIT, WORD_GRID_COLS,
};
