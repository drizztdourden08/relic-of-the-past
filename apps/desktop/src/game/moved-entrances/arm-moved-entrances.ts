/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { ENTRANCE_DOORS } from '@rotp/randomizer';
import type { EntranceId, SeedEntrances } from '@rotp/randomizer';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { setSeedTableActive } from '../item-power';

const numberOf = (id: EntranceId): number => ENTRANCE_DOORS.find((door) => door.id === id)?.entrance ?? 0;

const armMovedEntrances = (entrances: SeedEntrances | undefined): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearMovedEntrances', null, [], []);
  const armed = (entrances ?? []).filter(({ door, leadsTo }) =>
    mod.ccall('WasmMoveEntrance', 'number', ['number', 'number'], [numberOf(door), numberOf(leadsTo)]) === 1);
  setSeedTableActive('entrances', armed.length > 0);
  if (armed.length > 0) logSeedSecret(`[Randomizer] Entrances moved: ${armed.map(({ door, leadsTo }) => `${door}>${leadsTo}`).join(', ')}`);
};

export { armMovedEntrances };
