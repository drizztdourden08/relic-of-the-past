/* @layer renderer-hud @kind logic */
import { BOX_FRAME, HINT_FLOOR, HINT_LINE, TILE } from '../PauseGearScreen.constants';
import { gearContentHeight } from './gear-content-height';

const hintY = (rows: number, lines: number): number =>
  Math.min(gearContentHeight(rows) + BOX_FRAME + TILE / 2, HINT_FLOOR - lines * HINT_LINE);

export { hintY };
