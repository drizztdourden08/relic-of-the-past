/* @layer bridge-wasm @kind logic */
import type { BurningFire } from '../real-fire.type';
import type { FireDraw } from './create-fire-pass.type';

const seenFires = ({ fires, corner: [left, top], view: { width, height } }: Pick<FireDraw, 'fires' | 'corner' | 'view'>): BurningFire[] =>
  fires.filter(({ spot: { box: [from, above, to, below] } }) => to > left && from < left + width && below > top && above < top + height);

export { seenFires };
