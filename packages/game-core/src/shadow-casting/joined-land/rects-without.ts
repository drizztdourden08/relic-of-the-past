/* @layer bridge-wasm @kind logic */
import type { Rect } from './joined-land.type';
import { rectShared } from './rect-shared';

const rectsWithout = (whole: Rect, hole: Rect | null): readonly Rect[] => {
  const cut = hole && rectShared(whole, hole);
  if (!cut) return [whole];
  return [
    { ...whole, bottom: cut.top }, { ...whole, top: cut.bottom },
    { left: whole.left, right: cut.left, top: cut.top, bottom: cut.bottom }, { left: cut.right, right: whole.right, top: cut.top, bottom: cut.bottom },
  ].filter(({ left, top, right, bottom }) => right > left && bottom > top);
};

export { rectsWithout };
