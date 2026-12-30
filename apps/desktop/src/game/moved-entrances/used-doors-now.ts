/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { ENTRANCE_DOORS } from '@rotp/randomizer';
import type { EntranceId } from '@rotp/randomizer';

const usedDoorsNow = (): ReadonlySet<EntranceId> => {
  const mod = getModule();
  if (!mod) return new Set();
  return new Set(ENTRANCE_DOORS.flatMap(({ id, entrance }) =>
    (mod.ccall('WasmMovedDoorUsed', 'number', ['number'], [entrance]) === 1 ? [id] : [])));
};

export { usedDoorsNow };
