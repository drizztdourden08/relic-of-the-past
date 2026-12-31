/* @layer bridge-wasm @kind logic */
import { seedRefusals } from '../seed-refusals';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import type { PondPrizeArm } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { isArmableOverrideId } from '@rotp/randomizer';
import { getModule } from '@rotp/game-core';

const setPondPrize = (arm: PondPrizeArm): void => {
  const { prize, newItem, messageId, fireId } = arm;
  if (!isArmableOverrideId(newItem)) {
    log.error(`[Randomizer] Pond prize refused: item 0x${newItem.toString(16)} `
      + `is outside the grantable id range (prize ${prize})`);
    seedRefusals.note('ponds');
    return;
  }
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setPondPrize called with no active module');
    return;
  }
  mod.ccall('WasmSetPondPrize', null, ['number', 'number', 'number', 'number'],
    [prize, newItem, messageId, fireId]);
  logSeedSecret(`[Randomizer] Pond prize ${prize} -> 0x${newItem.toString(16)} (msg ${messageId})`);
};

export { setPondPrize };
