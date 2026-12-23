/* @layer shared-store @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { importNamesPack, removeNamesPack } from '../../names-pack/store';
import type { InstallProgress, PackInstaller } from '@rotp/hub-contracts';

const install = async (bytes: Uint8Array, files: FileStore, onProgress: (p: InstallProgress) => void) => {
  const { id } = await importNamesPack(files, bytes);
  onProgress({ phase: 'unpack', done: 1, total: 1 });
  return { installedName: id };
};

const uninstall = (installedName: string, files: FileStore): Promise<void> => removeNamesPack(files, installedName);

const rnamesInstaller: PackInstaller = { container: 'rnames', install, uninstall };

export { rnamesInstaller };
