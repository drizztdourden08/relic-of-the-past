/* @layer bridge-wasm @kind logic */
import { useSessionStore } from '@drizztdourden08/brock-randomizer/renderer';
import { seedRun } from '../../room-seed/seed-run';
import { clearPendingBoot } from './clear-pending-boot';
import { dropOnlinePlacement } from './drop-online-placement';
import { stopActive } from './stop-active';

const resetSession = (): void => {
  seedRun.isArmed = false;
  clearPendingBoot();
  stopActive();
  if (useSessionStore.getState().placement !== null) dropOnlinePlacement();
};

export { resetSession };
