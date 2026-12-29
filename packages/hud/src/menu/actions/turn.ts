/* @layer shared-hud @kind logic */
import { stay } from './stay';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';
import { TURNS } from './turn.constants';

const turn = ({ state }: MenuMoment, by: 1 | -1): HudMenuStep => (
  stay({ ...state, turned: ((state.turned ?? 0) + by + TURNS) % TURNS })
);

export { turn };
