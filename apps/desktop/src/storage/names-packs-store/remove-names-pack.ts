/* @layer renderer-lib @kind logic */
import { removeNamesPack as removeStoredPack } from '@rotp/languages';
import { romsUsingPack } from '@app/profiles/storage/roms-using-pack';
import { changeText, rebuildSoon } from '../assets-store';
import { platformFiles } from '../platform-files';

const removeNamesPack = async (id: string): Promise<void> => {
  const romFiles = await romsUsingPack(platformFiles(), id);
  await changeText(() => removeStoredPack(platformFiles(), id), romFiles);
  rebuildSoon(romFiles);
};

export { removeNamesPack };
