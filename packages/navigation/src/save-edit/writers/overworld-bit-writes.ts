/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE } from '@rotp/game-core';
import { BYTE_MASK, OVERWORLD_AREA_COUNT } from './writers.constants';
import type { FactWriter } from './write-plan.type';

/** The overworld area byte of a check, with the bits the tracker reads set or cleared. */
const overworldBitWrites: FactWriter = ({ owScreen, mask }, block, done) => {
  if (owScreen === undefined || mask === undefined) return null;
  if (owScreen >= OVERWORLD_AREA_COUNT || mask === 0) return 'no-detection';
  const offset = OW_EVENT_BASE + owScreen;
  const byte = block[offset] ?? 0;
  return [{ offset, after: (done ? byte | mask : byte & ~mask) & BYTE_MASK }];
};

export { overworldBitWrites };
