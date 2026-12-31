/* @layer renderer-app @kind logic */
import { installMod } from '@rotp/mods';
import type { OpenedRmod } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import { readMods } from '../run/read-mods';
import { stopMod } from '../run/stop-mod';

const putInPlace = async (opened: OpenedRmod): Promise<void> => {
  stopMod(opened.mod.id);
  await installMod(platformFiles(), opened);
  await readMods();
};

export { putInPlace };
