/* @layer shared-hud @kind logic */
import type { HudMenuStep } from '../menu-event.type';
import type { HudMenuState } from '../menu-state.type';
import { stay } from './stay';

const letterUnder = (state: HudMenuState, cell: Readonly<Record<string, number>> | undefined): HudMenuStep => (
  cell?.grid_row === undefined || cell.grid_column === undefined
    ? stay(state)
    : { state, effect: { do: 'letter', row: cell.grid_row, column: cell.grid_column } }
);

export { letterUnder };
