/* @layer renderer-app @kind logic */
import { DROP_MOVED_PX, DROP_TRIES } from './collect-drops.constants';
import type { DropCase, DropRun, DropTarget } from './collect-drops.type';
import { dropSpot } from './drop-spot';
import { pixelGap } from './pixel-gap';
import { groundNow } from './walk/ground-now';

const isWorthWalk = ({ fate, tries, aimed, drop }: DropCase): boolean => {
  if (fate !== 'ground') return false;
  return tries === 0 || (tries < DROP_TRIES && pixelGap(aimed, drop.world) >= DROP_MOVED_PX);
};

const waitFor = ({ item, spot }: DropTarget): number => spot.steps + Math.max(0, item.drop.height);

const nearestDrop = ({ core, live, watch }: DropRun): DropTarget | null => {
  const open = watch.cases.filter(isWorthWalk);
  if (open.length === 0) return null;
  const ground = groundNow(core, live);
  if (!ground) return null;
  const [nearest] = open
    .flatMap((item) => {
      const spot = dropSpot(ground, item.drop);
      return spot ? [{ item, spot }] : [];
    })
    .sort((one, other) => waitFor(one) - waitFor(other));
  return nearest ?? null;
};

export { nearestDrop };
