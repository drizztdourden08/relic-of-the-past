/* @layer bridge-wasm @kind logic */
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { seedRefusals } from '../seed-refusals';
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setFluteDigSpotActive } from '../item-power';

const setFluteDigSpot = (position: number): void => {
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setFluteDigSpot called with no active module');
    return;
  }
  const accepted = mod.ccall('WasmSetFluteDigSpot', 'number', ['number'], [position]) === 1;
  setFluteDigSpotActive(accepted);
  if (accepted) logSeedSecret(`[Randomizer] Flute dig spot moved to tile 0x${position.toString(16)}`);
  else {
    log.error(`[Randomizer] Flute dig spot refused: tile 0x${position.toString(16)}`);
    seedRefusals.note('dig');
  }
};

export { setFluteDigSpot };
