/* @layer bridge-wasm @kind logic */
import { seedRefusals } from '../seed-refusals';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { log } from '../../log-bus';
import { isArmableOverrideId } from '@rotp/randomizer';
import { getModule, setItemOverridesActive } from '@rotp/game-core';
import { reassertGateWord3 } from '../live-settings';

const setChestSlotOverride = (roomId: number, slot: number, newItem: number, messageId = -1): void => {
  if (!isArmableOverrideId(newItem)) {
    log.error(`[Randomizer] Override refused: item id 0x${newItem.toString(16)} is outside the native grant table (room ${roomId} slot ${slot})`);
    seedRefusals.note('items');
    return;
  }
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setChestSlotOverride called with no active module');
    return;
  }
  setItemOverridesActive(true);
  reassertGateWord3();
  mod.ccall('WasmSetChestSlotOverride', null, ['number', 'number', 'number', 'number'],
    [roomId, slot, newItem, messageId]);
  logSeedSecret(`[Randomizer] Override set: room ${roomId} slot ${slot} -> 0x${newItem.toString(16)} (msg ${messageId})`);
};

export { setChestSlotOverride };
