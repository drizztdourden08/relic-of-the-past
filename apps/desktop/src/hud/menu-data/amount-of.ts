/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { BOMB_ITEM, BOW_ITEM } from './menu-data.constants';
import type { MenuGame } from './menu-data.type';

const amountOf = ({ hud }: MenuGame, hudItem: number, owned: boolean): HudMenuEntry['numbers'] => {
  if (!owned) return {};
  if (hudItem === BOW_ITEM) return { amount: hud.arrows };
  return hudItem === BOMB_ITEM ? { amount: hud.bombs } : {};
};

export { amountOf };
