/* @layer bridge-wasm @kind logic */
import { outlineHas } from '../../../shadow-casting/height-scene';
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { riseAt } from '../rise-at';
import { boxOfThing } from './box-of-thing';
import { cellInside } from './cell-inside';
import type { ThingWork } from './snow-things.type';
import { standsOnLand } from './stands-on-land';

const isOfTreeBehind = ({ draft, owners }: ThingWork, found: FoundObject, cell: number, at: readonly [across: number, down: number]): boolean => {
  const { outline } = found.object, before = draft.found[owners[cell] ?? -1];
  return before !== undefined && outline !== null && (before.isCovered === true || found.isCovered === true) && !outlineHas(outline, ...at);
};

const ownThing = (work: ThingWork, found: FoundObject, number: number): void => {
  const { draft, owners, rules } = work, isOnLand = standsOnLand(work, found), { x, y, width, height } = boxOfThing(found);
  for (let at = 0; at < width * height; at += 1) {
    const across = at % width, down = Math.floor(at / width), cell = cellInside(draft, x + across, y + down);
    if (cell < 0) continue;
    const rise = riseAt(draft.scene, cell);
    if (rise > 0) owners[cell] = isOfTreeBehind(work, found, cell, [across, down]) ? owners[cell] ?? number : number;
    else if (rise === 0) (isOnLand ? rules.ground : rules.water)(cell);
  }
};

const ownThings = (work: ThingWork): void => {
  for (const [number, found] of work.draft.found.entries()) ownThing(work, found, number);
};

export { ownThings };
