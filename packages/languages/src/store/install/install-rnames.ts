/* @layer shared-store @kind logic */
import { folderPackInstaller } from '@rotp/hub-contracts';
import { importNamesPack, removeNamesPack } from '../../names-pack/store';

const rnamesInstaller = folderPackInstaller('rnames', { importPack: importNamesPack, removePack: removeNamesPack });

export { rnamesInstaller };
