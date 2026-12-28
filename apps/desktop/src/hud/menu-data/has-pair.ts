/* @layer renderer-hud @kind logic */
import { SHARED_SLOT } from '@rotp/game-data';
import { BOW_ITEM } from './menu-data.constants';
import type { HeldCell } from './menu-data.type';

const hasPair = ({ hudItem, pairOf }: HeldCell, shared: number): boolean =>
  pairOf !== undefined || (hudItem === BOW_ITEM && (shared & SHARED_SLOT.bothBows) !== 0);

export { hasPair };
