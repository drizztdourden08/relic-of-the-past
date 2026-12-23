/* @layer shared-store @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { InstallProgress, PackInstaller } from '@rotp/hub-contracts';
import { importHudPack } from '../../hud-pack/store/import-hud-pack';
import { removeHudPack } from '../../hud-pack/store/remove-hud-pack';

const install = async (bytes: Uint8Array, files: FileStore, onProgress: (p: InstallProgress) => void) => {
  const { id } = await importHudPack(files, bytes);
  onProgress({ phase: 'unpack', done: 1, total: 1 });
  return { installedName: id };
};

const uninstall = (installedName: string, files: FileStore): Promise<void> => removeHudPack(files, installedName);

const rhudInstaller: PackInstaller = { container: 'rhud', install, uninstall };

export { rhudInstaller };
