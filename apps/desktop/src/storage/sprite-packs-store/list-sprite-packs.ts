/* @layer renderer-lib @kind logic */
import { listSpritePacks as listStoredPacks } from '@rotp/packs';
import type { OrderedSpritePack } from '@rotp/packs';
import { platformFiles } from '../platform-files';

const listSpritePacks = (): Promise<OrderedSpritePack[]> => listStoredPacks(platformFiles());

export { listSpritePacks };
