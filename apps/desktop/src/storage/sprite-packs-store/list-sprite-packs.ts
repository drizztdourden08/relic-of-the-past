/* @layer renderer-lib @kind logic */
import { listSpritePacks as listStoredPacks } from '@rotp/packs';
import type { OrderedSpritePack } from '@rotp/packs';
import { isModPack } from '@rotp/mods';
import { platformFiles } from '../platform-files';

const listSpritePacks = async (): Promise<OrderedSpritePack[]> => (await listStoredPacks(platformFiles())).filter(({ packId }) => !isModPack(packId));

export { listSpritePacks };
