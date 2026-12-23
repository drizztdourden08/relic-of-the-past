/* @layer shared-store @kind logic */
import type { Container } from '../types';
import type { FolderPackActions, PackInstaller } from './installer.type';

const folderPackInstaller = (container: Container, { importPack, removePack }: FolderPackActions): PackInstaller => ({
  container,
  install: async (bytes, files, onProgress) => {
    const { id } = await importPack(files, bytes);
    onProgress({ phase: 'unpack', done: 1, total: 1 });
    return { installedName: id };
  },
  uninstall: (installedName, files) => removePack(files, installedName),
});

export { folderPackInstaller };
