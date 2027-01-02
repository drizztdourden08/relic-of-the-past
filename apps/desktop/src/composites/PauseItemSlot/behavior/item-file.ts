/* @layer renderer-hud @kind logic */
import { cartridgeItemFileOf } from '@rotp/game-data';
import type { ItemArt } from '../PauseItemSlot.type';

const itemFile = (sprite: string, art: ItemArt): string => (art === 'gba' ? cartridgeItemFileOf(sprite) ?? sprite : sprite);

export { itemFile };
