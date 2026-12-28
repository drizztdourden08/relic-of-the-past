/* @layer bridge-wasm @kind logic */
import { NO_SPRITES } from './sprite-packs.constants';
import type { GameSprites } from './sprite-packs.type';

const pendingGameSprites: { current: GameSprites } = { current: NO_SPRITES };

export { pendingGameSprites };
