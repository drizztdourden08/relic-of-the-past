/* @layer renderer-app @kind constants */
import type { ShopSeamKind } from '@rotp/game-data';

const SEAM_SPRITES: Readonly<Record<ShopSeamKind, number>> = { shelf: 0xbb, cauldron: 0xe9, bomb: 0xb5 };

export { SEAM_SPRITES };
