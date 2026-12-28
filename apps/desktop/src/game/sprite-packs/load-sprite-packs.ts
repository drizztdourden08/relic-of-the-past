/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { pendingGameSprites } from './pending-game-sprites';
import { prepareGameSprites } from './prepare-game-sprites';
import { NO_PACK_IDS } from './sprite-packs.constants';
import { spritePacksAllowed } from './sprite-packs-allowed';

const loadSpritePacks = async (
  { romFile, spritePacks }: Pick<Profile, 'romFile' | 'spritePacks'>, settings: GameSettings,
): Promise<void> => {
  const packIds = spritePacksAllowed(settings) ? spritePacks ?? NO_PACK_IDS : NO_PACK_IDS;
  pendingGameSprites.current = await prepareGameSprites({ romFile, packIds });
};

export { loadSpritePacks };
