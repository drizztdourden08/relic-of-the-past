/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { getModule, ITEM_POWER_GATE_WORD } from '@rotp/game-core';

const writeItemPowerWord = (seedWord: number, gameplayBits: number): void => {
  const mod = getModule();
  if (!mod) {
    if (seedWord !== 0) log.error('[Randomizer] setItemPower called with no active module');
    return;
  }
  try {
    mod.ccall('WasmSetGateWord', null, ['number', 'number'], [ITEM_POWER_GATE_WORD, seedWord | gameplayBits]);
  } catch {
    log.error('[Randomizer] Item power refused: this core has no gate word 4');
  }
};

export { writeItemPowerWord };
