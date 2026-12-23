/* @layer renderer-lib @kind logic */
import { saveNamesPack } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { romsUsingPack } from '@app/profiles/storage/roms-using-pack';
import { changeText, rebuildSoon } from '../assets-store';
import { platformFiles } from '../platform-files';

const writeNamesPack = async (pack: NamePack, license = ''): Promise<void> => {
  const romFiles = await romsUsingPack(platformFiles(), pack.id);
  await changeText(() => saveNamesPack(platformFiles(), pack, license), romFiles);
  rebuildSoon(romFiles);
};

export { writeNamesPack };
