/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import type { SeedGba } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';

const armSeedRiddles = (gba?: SeedGba): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearSeedRiddles', null, [], []);
  mod.ccall('WasmSetRiddleTeaches', null, ['number'], [gba?.technique === 'riddles' ? 1 : 0]);
  setSeedTableActive('gba', gba !== undefined);
};

export { armSeedRiddles };
