/* @layer renderer-app @kind logic */
import type { DropRun, DropTarget } from './collect-drops.type';
import { dropHalt } from './drop-halt';
import type { EndingStop } from './hand-play.type';
import { isEnding } from './is-ending';
import { nearestDrop } from './nearest-drop';
import { waitForPickup } from './wait-for-pickup';
import { walkToPoint } from './walk/walk-to-point';

const walkToDrop = async (run: DropRun, { item, spot }: DropTarget): Promise<EndingStop | null> => {
  const { core, live, watch } = run;
  item.tries += 1;
  item.aimed = item.drop.world;
  const walk = await walkToPoint({ core, pad: watch.pad, live, point: spot.position, floor: item.drop.floor });
  if (item.fate === 'ground') item.stop = walk.reason;
  if (isEnding(walk.reason)) return walk.reason;
  if (item.fate !== 'ground') return null;
  const miss = await waitForPickup(run, item);
  item.reason = walk.reason === 'arrived'
    ? miss
    : `Link was stopped on the way at ${walk.end.x},${walk.end.y} (${walk.reason})`;
  return null;
};

const walkToDrops = async (run: DropRun): Promise<EndingStop | null> => {
  for (;;) {
    const halt = dropHalt(run);
    if (halt) return halt;
    const target = nearestDrop(run);
    if (!target) return null;
    if (run.watch.pad.isOutOfTime()) return 'time-limit';
    const stop = await walkToDrop(run, target);
    if (stop) return stop;
  }
};

export { walkToDrops };
