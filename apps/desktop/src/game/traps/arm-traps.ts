/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { asNativeReceiveId, getItem } from '@rotp/game-data';
import type { SeedTraps } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';
import { SKULL_LOOK } from './arm-traps.constants';

const lookIdOf = (look: SeedTraps['looks'][number]): number =>
  (look === null ? SKULL_LOOK : asNativeReceiveId(getItem(look).gameId?.receiveItemId) ?? SKULL_LOOK);

const armTraps = (traps?: SeedTraps): void => {
  const mod = getModule();
  if (!mod) return;
  setSeedTableActive('traps', traps !== undefined);
  if (traps === undefined) {
    mod.ccall('WasmClearTraps', null, [], []);
    return;
  }
  const { bees, seconds, take, looks, share } = traps;
  mod.ccall('WasmSetTraps', null, ['number', 'number', 'number'], [bees, seconds, take]);
  looks.forEach((look, slot) => mod.ccall('WasmSetTrapLook', null, ['number', 'number'], [slot, lookIdOf(look)]));
  log.randomizer(`[Randomizer] Traps on, ${share} percent of the filler`);
};

export { armTraps };
