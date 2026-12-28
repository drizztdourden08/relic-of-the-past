/* @layer shared-store @kind logic */
import { folderPackInstaller } from '@rotp/hub-contracts';
import { importSpritePack } from '../../sprite-pack/store/import-sprite-pack';
import { removeSpritePack } from '../../sprite-pack/store/remove-sprite-pack';

const rsprInstaller = folderPackInstaller('rspr', { importPack: importSpritePack, removePack: removeSpritePack });

export { rsprInstaller };
