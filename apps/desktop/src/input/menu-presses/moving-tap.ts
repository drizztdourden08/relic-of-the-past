/* @layer renderer-lib @kind logic */
import { MOVE_PRESSES } from './menu-presses.constants';
import type { MenuControl } from './menu-presses.type';

const movingTap = (control: MenuControl): MenuControl =>
  control.presses.some((press) => MOVE_PRESSES.includes(press)) ? { ...control, slot: null } : control;

export { movingTap };
