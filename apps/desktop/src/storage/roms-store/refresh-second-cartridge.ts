/* @layer renderer-lib @kind logic */
import { useSecondCartridgeStore } from '@app/stores/second-cartridge-store';
import { listSupplements } from './list-supplements';

const refreshSecondCartridge = async (): Promise<void> => {
  const supplements = await listSupplements();
  useSecondCartridgeStore.getState().setImported(supplements.length > 0);
};

export { refreshSecondCartridge };
