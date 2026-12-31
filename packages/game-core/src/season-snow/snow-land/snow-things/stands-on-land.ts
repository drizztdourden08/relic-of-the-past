/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { riseAt } from '../rise-at';
import { boxOfThing } from './box-of-thing';
import { cellInside } from './cell-inside';
import { AROUND } from './snow-things.constants';
import type { ThingWork } from './snow-things.type';

const standsOnLand = ({ draft, rules }: ThingWork, found: FoundObject): boolean => {
  const { x, y, width, height } = boxOfThing(found);
  let land = 0, all = 0;
  const look = (cell: number): void => {
    if (cell < 0 || riseAt(draft.scene, cell) !== 0) return;
    all += 1;
    if (rules.isGround(cell)) land += 1;
  };
  for (let at = -AROUND.before; at <= Math.max(width, height); at += AROUND.step) {
    look(cellInside(draft, x + at, y - AROUND.above));
    look(cellInside(draft, x + at, y + height + AROUND.behind));
    look(cellInside(draft, x - AROUND.above, y + at));
    look(cellInside(draft, x + width + AROUND.behind, y + at));
  }
  return land * 2 > all;
};

export { standsOnLand };
