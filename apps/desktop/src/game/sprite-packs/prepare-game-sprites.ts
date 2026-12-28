/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { readSpritePacks } from '../../storage/sprite-packs-store';
import { buildGameSprites } from './build-game-sprites';
import { logRefusals } from './log-refusals';
import { romTargetArt } from './rom-target-art';
import { NO_KEY, NO_SPRITES } from './sprite-packs.constants';
import type { GameSprites, SpritePackChoice } from './sprite-packs.type';
import { spritesKey } from './sprites-key';
import { targetsOfPacks } from './targets-of-packs';

const prepareGameSprites = async (choice: SpritePackChoice): Promise<GameSprites> => {
  const key = spritesKey(choice);
  if (key === NO_KEY) return NO_SPRITES;
  try {
    const packs = await readSpritePacks(choice.packIds);
    const art = await romTargetArt(choice.romFile, targetsOfPacks(packs));
    const { table, patches, items, used, refusals } = await buildGameSprites({ packs, art });
    logRefusals(refusals);
    log.app(`[SpritePacks] ${packs.length} packs on, ${used.length} sprites replaced, ${patches.length} rooms changed`);
    return { key, table, patches, items };
  } catch (err) {
    log.error(`[SpritePacks] The sprite packs could not be prepared: ${err instanceof Error ? err.message : err}`);
    return { ...NO_SPRITES, key };
  }
};

export { prepareGameSprites };
