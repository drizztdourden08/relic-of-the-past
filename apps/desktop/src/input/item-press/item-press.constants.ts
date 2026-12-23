/* @layer renderer-lib @kind constants */
import { SNES_BUTTON_BITS } from '@rotp/game-data';

const ITEM_BIT = 1 << SNES_BUTTON_BITS.Y;
const ITEM_PRESS_MS = 80;
const ITEM_WAIT_MS = 2000;

export { ITEM_BIT, ITEM_PRESS_MS, ITEM_WAIT_MS };
