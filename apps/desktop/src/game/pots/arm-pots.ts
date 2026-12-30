/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { potFindsOf } from '@rotp/randomizer';
import type { SeedPots } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';
import { potsNow } from './pots-now';

const armPots = (pots: SeedPots | undefined): void => {
  potsNow.set(pots);
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearSeedPots', null, [], []);
  for (const { room, finds } of potFindsOf(pots)) {
    for (const { position, secret } of finds) mod.ccall('WasmAddSeedPot', 'number', ['number', 'number', 'number'], [room, position, secret]);
  }
  setSeedTableActive('pots', pots !== undefined);
};

export { armPots };
