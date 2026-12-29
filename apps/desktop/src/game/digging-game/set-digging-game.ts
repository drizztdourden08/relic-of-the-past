/* @layer bridge-wasm @kind logic */
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setSeedTableActive } from '../item-power';
import type { DiggingGameRules } from '@rotp/randomizer';

const setDiggingGame = ({ firstDig, odds }: DiggingGameRules): void => {
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setDiggingGame called with no active module');
    return;
  }
  const accepted = mod.ccall('WasmSetDiggingGame', 'number', ['number', 'number'], [firstDig, odds]) === 1;
  setSeedTableActive('digging-game', accepted);
  const rules = `prize from dig ${firstDig}, odds ${odds} of 256`;
  if (accepted) logSeedSecret(`[Randomizer] Digging Game armed: ${rules}`);
  else log.error(`[Randomizer] Digging Game refused: ${rules}`);
};

export { setDiggingGame };
