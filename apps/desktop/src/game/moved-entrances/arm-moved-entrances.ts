/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import type { SeedEntrances } from '@rotp/randomizer';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { setSeedTableActive } from '../item-power';
import { entranceDoorOf } from './entrance-door-of';
import { entrancesNow } from './entrances-now';

const armMovedEntrances = (entrances: SeedEntrances | undefined): void => {
  entrancesNow.set(entrances);
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearMovedEntrances', null, [], []);
  const armed = (entrances ?? []).filter(({ door, leadsTo }) =>
    mod.ccall('WasmMoveEntrance', 'number', ['number', 'number'], [entranceDoorOf(door).entrance, entranceDoorOf(leadsTo).entrance]) === 1);
  setSeedTableActive('entrances', armed.length > 0);
  if (armed.length > 0) logSeedSecret(`[Randomizer] Entrances moved: ${armed.map(({ door, leadsTo }) => `${door}>${leadsTo}`).join(', ')}`);
};

export { armMovedEntrances };
