/* @layer renderer-hud @kind logic */
import type { MenuEngine } from '../../LayoutMenuView.type';

const isHolding = ({ numbers }: Pick<MenuEngine, 'numbers'>): boolean => numbers.carrying === 1 || numbers.assigning === 1;

export { isHolding };
