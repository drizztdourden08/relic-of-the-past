/* @layer shared-game @kind logic */
import type { ItemRecord } from '../../../data';
import { FOUR_SWORD_SPRITE_FILES } from '../../../data/sprite-manifest/four-sword-files';
import { rupeeGemSpriteFileOf } from '../../../data/sprite-manifest/rupee-gem-files';
import { spriteFilename } from './sprite-filename';

const itemSpriteFile = (item: ItemRecord): string | undefined =>
  rupeeGemSpriteFileOf(item.gameId?.receiveItemId) ?? FOUR_SWORD_SPRITE_FILES[item.id] ?? spriteFilename(item.spriteId);

export { itemSpriteFile };
