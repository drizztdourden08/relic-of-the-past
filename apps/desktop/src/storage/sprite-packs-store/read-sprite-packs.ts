/* @layer renderer-lib @kind logic */
import { getSpritePack } from '@rotp/packs';
import type { OrderedSpritePack } from '@rotp/packs';
import { platformFiles } from '../platform-files';

const readSpritePacks = async (packIds: readonly string[]): Promise<OrderedSpritePack[]> => {
  const packs = await Promise.all(packIds.map((id) => getSpritePack(platformFiles(), id)));
  return packs.filter((pack) => pack !== null);
};

export { readSpritePacks };
