/* @layer renderer-components @kind logic */
import { UNIT_PX } from '../ManualSaveDialog.constants';
import type { ManualForm } from '../ManualSaveDialog.type';
import { placeLimit } from './place-limit';

const fitPlace = (from: ManualForm, to: ManualForm): ManualForm => {
  const limit = placeLimit(to);
  const fit = (value: number): number => Math.min(Math.floor((value * UNIT_PX[from.mode]) / UNIT_PX[to.mode]), limit);
  return { ...to, x: fit(to.x), y: fit(to.y) };
};

export { fitPlace };
