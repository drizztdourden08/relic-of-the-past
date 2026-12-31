/* @layer renderer-app @kind logic */
import { toast } from '@drizztdourden08/tessera/composites';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { replaySlot } from './replay-slot';
import { KEPT_SEED_PLAYS, KEPT_SEED_TOAST_ID, KEPT_SEED_TOAST_MS } from './room-seed.constants';
import type { KeptGreeting } from './room-seed.type';

const playOnKeptSeed = (kept: KeptGreeting | null): void => {
  replaySlot.next = kept;
  if (kept === null) return;
  log.randomizer('[Online] The room does not answer, the seed of the last connection plays', 'warn');
  toast({ id: KEPT_SEED_TOAST_ID, message: textOf(KEPT_SEED_PLAYS), variant: 'warning', duration: KEPT_SEED_TOAST_MS });
};

export { playOnKeptSeed };
