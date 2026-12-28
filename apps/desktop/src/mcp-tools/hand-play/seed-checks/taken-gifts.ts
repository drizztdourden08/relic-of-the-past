/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { POND_INSTANCES } from '@rotp/randomizer';
import type { LocationKey, Placement } from '@rotp/randomizer';
import { WISH_PONDS } from './seed-checks.constants';

const takenAt = (core: DevCore, pondId: string): number => {
  const pond = WISH_PONDS.indexOf(pondId);
  return Number(pond < 0
    ? core.ccall('WasmPondThrowsTaken', 'number', [], [])
    : core.ccall('WasmWishPondThrowsTaken', 'number', ['number'], [pond]));
};

const takenGifts = (core: DevCore, { locations }: Placement): LocationKey[] => POND_INSTANCES.flatMap(({ id, slots }) => {
  const recorded = slots.filter(({ ladder }) => ladder === undefined);
  return Array.from({ length: takenAt(core, id) }, (_unused, at) => at + 1)
    .map((rung) => recorded.find((slot) => slot.rung === rung)?.key ?? `slot-pond-${id}-${rung}` as LocationKey)
    .filter((key) => locations[key] !== undefined);
});

export { takenGifts };
