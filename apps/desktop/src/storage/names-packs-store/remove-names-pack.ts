/* @layer renderer-lib @kind logic */
import { removeNamesPack as removeStoredPack } from '@rotp/languages';
import { recompileAll } from '../assets-store';
import { platformFiles } from '../platform-files';
import { packInUse } from './packs-in-use';

const removeNamesPack = async (id: string): Promise<void> => {
  const used = await packInUse(id);
  await removeStoredPack(platformFiles(), id);
  if (used) await recompileAll();
};

export { removeNamesPack };
