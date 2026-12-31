/* @layer bridge-wasm @kind logic */
import { clearSessionDialogue as clearInCore } from '@rotp/game-core';
import { composeModLines } from './compose-mod-lines';

const clearSessionDialogue = (): void => {
  clearInCore();
  composeModLines();
};

export { clearSessionDialogue };
