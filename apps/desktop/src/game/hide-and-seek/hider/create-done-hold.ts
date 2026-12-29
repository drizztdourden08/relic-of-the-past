/* @layer bridge-wasm @kind logic */
import { devMemory, getModule } from '@rotp/game-core';
import { DONE_HELD_MS, L_AND_R, PAD_RAM } from '../hide-and-seek.constants';

const createDoneHold = (): ((at: number) => boolean) => {
  let since: number | null = null;

  return (at) => {
    const core = getModule();
    const isHeld = core !== null && (devMemory.read(core, 'ram', PAD_RAM) & L_AND_R) === L_AND_R;
    since = isHeld ? since ?? at : null;
    return since !== null && at - since >= DONE_HELD_MS;
  };
};

export { createDoneHold };
