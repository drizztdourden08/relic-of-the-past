/* @layer bridge-wasm @kind logic */
import { sramSyncHolder } from './sram-sync-holder';

const dropSramSync = (): void => {
  sramSyncHolder.current?.pause();
  sramSyncHolder.current = null;
};

export { dropSramSync };
