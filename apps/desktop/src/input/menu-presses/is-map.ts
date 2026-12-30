/* @layer renderer-lib @kind logic */
import type { MenuTap } from './menu-presses.type';

const isMap = ({ presses }: MenuTap): boolean => presses.includes('map');

export { isMap };
