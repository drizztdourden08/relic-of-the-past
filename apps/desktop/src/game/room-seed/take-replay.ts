/* @layer renderer-app @kind logic */
import { replaySlot } from './replay-slot';
import type { KeptGreeting } from './room-seed.type';

const takeReplay = (): KeptGreeting | null => {
  const { next } = replaySlot;
  replaySlot.next = null;
  return next;
};

export { takeReplay };
