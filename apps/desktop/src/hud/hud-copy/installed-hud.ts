/* @layer renderer-lib @kind logic */
import { useCatalogInstalled } from '@drizztdourden08/brock-catalog/renderer';
import { packOfRecord } from '@rotp/hub-contracts';
import type { InstalledPack } from '@rotp/hub-contracts';

const installedHud = async (packId: string): Promise<InstalledPack | null> => {
  await useCatalogInstalled.getState().reload();
  const packs = useCatalogInstalled.getState().records.map(packOfRecord);
  return packs.find((pack) => pack?.kind === 'hud' && pack.installedName === packId) ?? null;
};

export { installedHud };
