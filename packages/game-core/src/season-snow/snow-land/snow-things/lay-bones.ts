/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { driftNoise } from '../drift-noise';
import { valueAt } from '../value-at';
import { boxOfThing } from './box-of-thing';
import { cellInside } from './cell-inside';
import { BONE } from './snow-things.constants';
import type { ThingWork } from './snow-things.type';

const layBones = ({ draft, rules }: ThingWork, found: FoundObject): void => {
  const box = boxOfThing(found);
  for (let at = 0; at < box.width * box.height; at += 1) {
    const x = box.x + (at % box.width), y = box.y + Math.floor(at / box.width), cell = cellInside(draft, x, y);
    if (cell >= 0 && valueAt(draft.light, cell) > BONE.light) rules.lay(cell, driftNoise(x, y, BONE.size, BONE.turn) > BONE.least ? BONE.depth : 0);
  }
};

export { layBones };
