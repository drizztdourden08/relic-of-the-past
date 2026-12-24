/* @layer shared-store @kind logic */
import { folderPackInstaller } from '@rotp/hub-contracts';
import { importHudPack } from '../../hud-pack/store/import-hud-pack';
import { removeHudPack } from '../../hud-pack/store/remove-hud-pack';

const rhudInstaller = folderPackInstaller('rhud', { importPack: importHudPack, removePack: removeHudPack });

export { rhudInstaller };
