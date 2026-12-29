/* @layer renderer-hud @kind logic */
import { isHolding } from './is-holding';
import { MOUSE_REACH_PX, TAP, TAP_HOLDING } from './menu-pointer.constants';
import type { MenuPointerInput, PointerSearch } from './menu-pointer.type';

const searchFor = (input: Pick<MenuPointerInput, 'numbers'>, isMouse: boolean): PointerSearch => {
  const search = isHolding(input) ? TAP_HOLDING : TAP;
  return isMouse ? { ...search, reach: MOUSE_REACH_PX } : search;
};

export { searchFor };
