/* @layer renderer-app @kind constants */
import type { ShopSeamKind } from '@rotp/game-data';

const SEAM_SPRITES: Readonly<Record<ShopSeamKind, number>> = { shelf: 0xbb, cauldron: 0xe9, bomb: 0xb5 };
const ROOM_QUARTER_PX = 256;
const SKULL = 'a trap, it wears a skull';

export { ROOM_QUARTER_PX, SEAM_SPRITES, SKULL };
