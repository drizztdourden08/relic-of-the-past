/* @layer bridge-wasm @kind logic */
import { seedRefusals } from '../seed-refusals';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { log } from '../../log-bus';
import { isArmableOverrideId, DROP_NO_FIRE_ID, TEMPLATE_MESSAGE } from '@rotp/randomizer';
import { getModule, setDropOverridesActive } from '@rotp/game-core';
import { reassertGateWord3 } from '../live-settings';
import type { SetDropOverrideParams } from './set-drop-override.type';

const setDropOverride = (params: SetDropOverrideParams): void => {
  const { roomId, big, newItem, messageId = TEMPLATE_MESSAGE, fireId = DROP_NO_FIRE_ID } = params;
  if (!isArmableOverrideId(newItem)) {
    log.error(`[Randomizer] Drop override refused: item 0x${newItem.toString(16)} `
      + `is outside the native grant table (room ${roomId})`);
    seedRefusals.note('items');
    return;
  }
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setDropOverride called with no active module');
    return;
  }
  setDropOverridesActive(true);
  reassertGateWord3();
  mod.ccall('WasmSetDropOverride', null, ['number', 'number', 'number', 'number', 'number'],
    [roomId, big ? 1 : 0, newItem, messageId, fireId]);
  logSeedSecret(`[Randomizer] Drop override set: room ${roomId} ${big ? 'big' : 'small'} `
    + `-> 0x${newItem.toString(16)} (msg ${messageId})`);
};

export { setDropOverride };
