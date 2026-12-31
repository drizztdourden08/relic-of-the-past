/* @layer bridge-wasm @kind logic */
import { seedRefusals } from '../seed-refusals';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import type { ScriptedGrantSurface } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { isArmableOverrideId } from '@rotp/randomizer';
import { getModule, setScriptedGrantsActive } from '@rotp/game-core';
import { reassertGateWord3 } from '../live-settings';
import { armCall } from './arm-call';

const setScriptedGrantOverride = (target: ScriptedGrantSurface, newItem: number,
  messageId = -1, fireId = -1): void => {
  if (target.surface === 'wish-pond' || target.surface === 'minigame-item') {
    log.error(`[Randomizer] Scripted grant override refused: a ${target.surface} arms with its whole table, never one at a time`);
    return;
  }
  if (!isArmableOverrideId(newItem)) {
    log.error(`[Randomizer] Scripted grant override refused: item 0x${newItem.toString(16)} `
      + `is outside the grantable id range (${target.surface})`);
    seedRefusals.note('items');
    return;
  }
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setScriptedGrantOverride called with no active module');
    return;
  }
  const ridesPondPlanGate = target.surface === 'pond';
  if (!ridesPondPlanGate) {
    setScriptedGrantsActive(true);
    reassertGateWord3();
  }
  armCall({ mod, target, newItem, messageId, fireId });
  logSeedSecret(`[Randomizer] Scripted grant override set: ${target.surface} `
    + `-> 0x${newItem.toString(16)} (msg ${messageId})`);
};

export { setScriptedGrantOverride };
