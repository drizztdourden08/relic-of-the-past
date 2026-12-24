/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import { DROP_MOVED_PX, DROP_TRIES } from './collect-drops.constants';
import type { DropCase, DropRun, DropTarget } from './collect-drops.type';
import { dropSpot } from './drop-spot';
import { pixelGap } from './pixel-gap';
import { walkField } from './walk-field';

const isWorthWalk = ({ fate, tries, aimed, drop }: DropCase): boolean => {
  if (fate !== 'ground') return false;
  return tries === 0 || (tries < DROP_TRIES && pixelGap(aimed, drop.world) >= DROP_MOVED_PX);
};

// A step of the walk and a pixel of the fall take about the same time.
const waitFor = ({ item, spot }: DropTarget): number => spot.steps + Math.max(0, item.drop.height);

const nearestDrop = ({ core, live, watch }: DropRun): DropTarget | null => {
  const open = watch.cases.filter(isWorthWalk);
  if (open.length === 0) return null;
  const field = walkField(live, devTeleport.playState(core).world);
  const [nearest] = open
    .flatMap((item) => {
      const spot = dropSpot(live, field, item.drop);
      return spot ? [{ item, spot }] : [];
    })
    .sort((one, other) => waitFor(one) - waitFor(other));
  return nearest ?? null;
};

export { nearestDrop };
