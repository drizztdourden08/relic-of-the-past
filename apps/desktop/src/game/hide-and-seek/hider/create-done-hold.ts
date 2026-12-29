/* @layer bridge-wasm @kind logic */
import { devMemory, getModule } from '@rotp/game-core';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { HIDDEN_VERBS, areVerbsDown } from '@app/input/pad-verbs';
import { DONE_HELD_MS, L_AND_R, PAD_RAM } from '../hide-and-seek.constants';

const isInGame = (): boolean => {
  const core = getModule();
  return core !== null && (devMemory.read(core, 'ram', PAD_RAM) & L_AND_R) === L_AND_R;
};

const isOnDevice = (): boolean => {
  const manager = peekInputManager();
  return manager !== null && areVerbsDown(manager, HIDDEN_VERBS);
};

const createDoneHold = (): ((at: number) => boolean) => {
  let since: number | null = null;

  return (at) => {
    since = isInGame() || isOnDevice() ? since ?? at : null;
    return since !== null && at - since >= DONE_HELD_MS;
  };
};

export { createDoneHold };
