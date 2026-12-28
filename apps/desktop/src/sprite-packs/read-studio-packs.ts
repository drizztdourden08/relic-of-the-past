/* @layer renderer-lib @kind logic */
import { romTargetArt, targetsOfPacks } from '@app/game/sprite-packs';
import { listSpritePacks } from '@app/storage/sprite-packs-store';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { studioPackOf } from './studio-pack-of';

const readStudioPacks = async (romFile: string): Promise<StudioPack[]> => {
  const packs = await listSpritePacks();
  const art = await romTargetArt(romFile, targetsOfPacks(packs));
  return Promise.all(packs.map((pack) => studioPackOf(pack, art)));
};

export { readStudioPacks };
