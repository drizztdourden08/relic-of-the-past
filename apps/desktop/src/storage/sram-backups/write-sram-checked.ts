/* @layer renderer-lib @kind logic */
import { log } from '../../log-bus';
import { portSaveStore } from '../saves-store/port-save-store';
import { bytesEqual } from './bytes-equal';

const writeSramChecked = async (profileId: string, image: Uint8Array): Promise<boolean> => {
  const { sram } = portSaveStore.store();
  try {
    if (bytesEqual(await sram.read(profileId), image)) return true;
    await sram.write(profileId, image);
    return bytesEqual(await sram.read(profileId), image);
  } catch (error) {
    log.app(`Writing the save file failed: ${error instanceof Error ? error.message : String(error)}`, 'error');
    return false;
  }
};

export { writeSramChecked };
