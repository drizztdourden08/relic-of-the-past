/* @layer bridge-wasm @kind logic */
import type { OrderedSpritePack } from '@rotp/packs';
import { buildGameSprites, romTargetArt, targetsOfPacks } from '../sprite-packs';
import type { PreviewSprites } from './sprite-preview.type';

const buildSpritesFor = async (romFile: string, packs: readonly OrderedSpritePack[]): Promise<PreviewSprites> => {
  const art = await romTargetArt(romFile, targetsOfPacks(packs));
  return buildGameSprites({ packs, art, draft: true });
};

export { buildSpritesFor };
