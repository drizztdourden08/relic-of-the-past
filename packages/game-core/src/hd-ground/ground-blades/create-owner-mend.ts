/* @layer bridge-wasm @kind logic */
import type { FrameMask } from '../../shadow-casting/renderer';
import { LARGE_TRAP, MOST_GROUND_OWNER, OWNER, OWNER_BYTES } from './ground-blades.constants';
import type { FoundTraps, Point, Trap } from './ground-blades.type';
import { hubSteps } from './hub-steps';
import { HUB_SIDE } from './hub-steps.constants';

const RIM_PX = 2;
const REACH = HUB_SIDE + RIM_PX * 2;

const createOwnerMend = (): ((frame: { mask: FrameMask; view: Point }, scene: FoundTraps) => void) => {
  const hub = hubSteps();
  let marked: { place: number; owner: number }[] = [];
  const isHub = (step: number, x: number, y: number): boolean => x >= 0 && y >= 0 && x < HUB_SIDE && y < HUB_SIDE && (hub[(step * HUB_SIDE + y) * HUB_SIDE + x] ?? 0) > 0;
  return ({ mask: { data, width, height }, view }, { traps, bursts }) => {
    for (const { place, owner } of marked) if (data[place] === OWNER.asDrawn) data[place] = owner;
    marked = [];
    const placeOf = (x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : (y * width + x) * OWNER_BYTES);
    const giveHub = ({ number, at, step }: Trap): void => {
      for (let pixel = 0; pixel < REACH * REACH; pixel += 1) {
        const x = (pixel % REACH) - RIM_PX, y = Math.floor(pixel / REACH) - RIM_PX, place = placeOf(at[0] - view[0] + x, at[1] - view[1] + y);
        if (place < 0) continue;
        const owner = data[place] ?? 0, isOwn = data[place + 1] === number, isFree = owner <= MOST_GROUND_OWNER && !isOwn;
        if (isHub(step, x, y) && isFree) data.set([OWNER.sprite, number], place);
        else if (!isHub(step, x, y) && isOwn && owner === OWNER.sprite) data.set([OWNER.floor, 0], place);
      }
    };
    for (const trap of traps) if (trap.size < LARGE_TRAP) giveHub(trap);
    for (const { x, y } of bursts.flatMap(({ dots }) => dots)) {
      const place = placeOf(x - view[0], y - view[1]), owner = data[place] ?? OWNER.asDrawn;
      if (place < 0 || owner === OWNER.asDrawn) continue;
      marked.push({ place, owner });
      data[place] = OWNER.asDrawn;
    }
  };
};

export { createOwnerMend };
