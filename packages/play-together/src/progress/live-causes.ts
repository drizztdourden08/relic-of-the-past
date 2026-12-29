/* @layer shared-together @kind logic */
import { LIVE_ROOM, NO_ROOM } from './progress.constants';

const wordAt = (block: Uint8Array, at: number): number => (block[at] ?? 0) | ((block[at + 1] ?? 0) << 8);

const liveCauses = (before: Uint8Array, now: Uint8Array): { at: number; bits: number }[] => {
  const room = wordAt(now, LIVE_ROOM);
  if (room === NO_ROOM || room !== wordAt(before, LIVE_ROOM)) return [];
  const added = wordAt(now, LIVE_ROOM + 2) & ~wordAt(before, LIVE_ROOM + 2);
  return [{ at: room * 2, bits: added & 0xff }, { at: room * 2 + 1, bits: added >> 8 }];
};

export { liveCauses };
