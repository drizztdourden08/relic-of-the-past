/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setDiggingGameActive } from '../item-power';
import type { DiggingGameRules } from '@rotp/randomizer';

const setDiggingGame = ({ firstDig, odds }: DiggingGameRules): void => {
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setDiggingGame called with no active module');
    return;
  }
  const accepted = mod.ccall('WasmSetDiggingGame', 'number', ['number', 'number'], [firstDig, odds]) === 1;
  setDiggingGameActive(accepted);
  const rules = `prize from dig ${firstDig}, odds ${odds} of 256`;
  if (accepted) log.randomizer(`[Randomizer] Digging Game armed: ${rules}`);
  else log.error(`[Randomizer] Digging Game refused: ${rules}`);
};

export { setDiggingGame };
