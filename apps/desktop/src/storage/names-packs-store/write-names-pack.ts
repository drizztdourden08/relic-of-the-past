/* @layer renderer-lib @kind logic */
import { saveNamesPack } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { recompileAll } from '../assets-store';
import { platformFiles } from '../platform-files';
import { packInUse } from './packs-in-use';

const writeNamesPack = async (pack: NamePack, license = ''): Promise<void> => {
  await saveNamesPack(platformFiles(), pack, license);
  if (await packInUse(pack.id)) await recompileAll();
};

export { writeNamesPack };
