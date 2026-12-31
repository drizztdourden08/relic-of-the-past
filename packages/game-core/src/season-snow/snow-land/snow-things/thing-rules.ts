/* @layer bridge-wasm @kind logic */
import { HOLE, MARKS, SORT } from '../snow-land.constants';
import type { SnowDraft } from '../snow-land.type';
import { valueAt } from '../value-at';
import { VEIL } from './snow-things.constants';
import type { ThingRules } from './snow-things.type';

const nothing = (): void => undefined;

const ashRules = ({ sorts, isGap, isTrimmed, veils }: SnowDraft): ThingRules => ({
  isGround: (cell) => sorts[cell] === SORT.ground && !isGap[cell],
  ground: nothing,
  water: (cell) => { veils[cell] = 0; },
  open: (cell) => { veils[cell] = 0; },
  lay: (cell, depth) => {
    if (depth > 0 && !sorts[cell]) isTrimmed[cell] = 1;
    veils[cell] = depth > 0 ? Math.min(VEIL.most, VEIL.least + depth * VEIL.perPixel) : VEIL.least;
  },
});

const snowRules = ({ sorts, shares, own, scene, light }: SnowDraft): ThingRules => {
  const isDry = (cell: number): boolean => scene.marks[cell * MARKS.channels + MARKS.water] === 0 && scene.marks[cell * MARKS.channels + MARKS.sky] === 0;
  return {
    isGround: (cell) => sorts[cell] === SORT.ground,
    water: nothing,
    open: (cell) => {
      sorts[cell] = SORT.none;
      own[cell] = -1;
    },
    ground: (cell) => {
      if (sorts[cell] !== SORT.standing && !(sorts[cell] === SORT.none && isDry(cell) && valueAt(light, cell) > HOLE.darker)) return;
      sorts[cell] = SORT.ground;
      shares[cell] = 1;
    },
    lay: (cell, depth) => {
      own[cell] = depth;
      sorts[cell] = depth > 0 ? SORT.raised : SORT.none;
    },
  };
};

const thingRules = (draft: SnowDraft): ThingRules => (draft.cover === 'ash' ? ashRules(draft) : snowRules(draft));

export { thingRules };
